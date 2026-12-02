/**
 * Outbox Pattern & Background Sync untuk Triks
 * Prinsip:
 * - Data user (progres, jawaban kuis, hasil tryout) disimpan lokal dulu di IndexedDB.
 * - Semua aksi tulis masuk ke `outbox`, lalu dikirim ke server saat online.
 * - Resolusi konflik:
 *   • Progres & jawaban user -> Client-wins (jangan pernah menimpa jawaban lokal user).
 *   • Data referensi/ranking -> Server-wins.
 * - Item terikat pemilik. Item tidak pernah dikirim atas nama akun lain.
 */

import { dbDelete, dbGet, dbGetAll, dbPut, dbPutSafe, type LocalAttemptRecord, type OutboxItem } from "./db"
import { timeoutSignal } from "./fetch-timeout"

export type SyncState = "saved-local" | "syncing" | "synced" | "error"

type SyncListener = (info: { state: SyncState; pendingCount: number; lastError?: string }) => void
const listeners = new Set<SyncListener>()

let currentState: SyncState = "synced"
let currentError: string | undefined
let flushing = false

async function notify() {
  const pending = await dbGetAll<OutboxItem>("outbox")
  const state: SyncState =
    flushing ? "syncing" : currentError && pending.length > 0 ? "error" : pending.length > 0 ? "saved-local" : "synced"
  currentState = state
  listeners.forEach((cb) => cb({ state, pendingCount: pending.length, lastError: currentError }))
}

export function subscribeSync(listener: SyncListener): () => void {
  listeners.add(listener)
  void notify()
  return () => {
    listeners.delete(listener)
  }
}

export async function getSyncSnapshot() {
  const pending = await dbGetAll<OutboxItem>("outbox")
  return {
    state: currentState,
    pendingCount: pending.length,
    lastError: currentError,
  }
}

export async function enqueueOutbox(
  item: Omit<OutboxItem, "id" | "createdAt" | "retries">
): Promise<OutboxItem> {
  const entry: OutboxItem = {
    ...item,
    id: `ob_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    createdAt: Date.now(),
    retries: 0,
  }
  await dbPut("outbox", entry)
  currentError = undefined
  await notify()

  if (typeof navigator !== "undefined" && "serviceWorker" in navigator) {
    try {
      const reg = await navigator.serviceWorker.ready
      const syncReg = reg as ServiceWorkerRegistration & { sync?: { register: (tag: string) => Promise<void> } }
      if (syncReg.sync) {
        await syncReg.sync.register("triks-sync-outbox")
      }
    } catch {
      // Safari iOS tidak mendukung Background Sync API -> fallback online/fokus.
    }
  }

  return entry
}

function backoffMs(retries: number) {
  return Math.min(60_000, 5_000 * 2 ** Math.min(retries, 4))
}

async function holdItem(item: OutboxItem, message: string, permanent = false) {
  await dbPutSafe<OutboxItem>("outbox", {
    ...item,
    blocked: true,
    permanent: permanent || item.permanent === true,
    lastError: message,
    lastAttemptAt: Date.now(),
    nextAttemptAt: permanent ? item.nextAttemptAt : Date.now() + 30_000,
  })
}

async function deferItem(item: OutboxItem, message: string) {
  const retries = item.retries + 1
  await dbPutSafe<OutboxItem>("outbox", {
    ...item,
    retries,
    blocked: false,
    lastError: message,
    lastAttemptAt: Date.now(),
    nextAttemptAt: Date.now() + backoffMs(retries),
  })
}

type Identity = { authenticated: boolean; username: string | null }

async function currentServerIdentity(): Promise<Identity | null> {
  try {
    const response = await fetch("/api/points", {
      cache: "no-store",
      signal: timeoutSignal(6000),
    })
    if (!response.ok) return null
    const data = (await response.json()) as { authenticated?: boolean; username?: string }
    if (data?.authenticated && data.username) {
      return { authenticated: true, username: String(data.username) }
    }
    return { authenticated: false, username: null }
  } catch {
    return null
  }
}

async function flushInner(): Promise<{ synced: number; failed: number }> {
  if (typeof navigator !== "undefined" && !navigator.onLine) {
    await notify()
    return { synced: 0, failed: 0 }
  }

  // Identitas hanya dari server. Tanpa identitas yang jelas, jangan kirim apa pun.
  const identity = await currentServerIdentity()
  if (!identity) {
    await notify()
    return { synced: 0, failed: 0 }
  }

  flushing = true
  currentError = undefined
  await notify()

  let synced = 0
  let failed = 0

  try {
    const items = (await dbGetAll<OutboxItem>("outbox")).sort((a, b) => a.createdAt - b.createdAt)
    for (const item of items) {
      if (item.permanent) continue
      if (item.nextAttemptAt && item.nextAttemptAt > Date.now()) continue

      if (!item.owner) {
        await holdItem(item, "Item lama tanpa pemilik; ditahan agar tidak terkirim atas nama akun lain.", true)
        failed++
        continue
      }

      if (!identity.authenticated) {
        await holdItem(item, "Masuk ke akun pemilik untuk mengirim hasil ini.")
        failed++
        continue
      }

      if (item.owner !== identity.username) {
        await holdItem(item, "Hasil ini milik akun lain; tidak dikirim atas nama akun ini.")
        failed++
        continue
      }

      try {
        const res = await fetch(item.url, {
          method: item.method,
          headers: { "Content-Type": "application/json" },
          body: item.body,
          signal: timeoutSignal(15000),
        })

        if (res.ok) {
          await dbDelete("outbox", item.id)
          if (item.attemptId) {
            const attempt = await dbGet<LocalAttemptRecord>("attempts", item.attemptId)
            if (attempt) {
              // Client-wins: pertahankan seluruh jawaban lokal, hanya tandai synced = true
              await dbPut("attempts", { ...attempt, synced: true })
            }
          }
          synced++
          continue
        }

        const data = await res.json().catch(() => ({} as { error?: string }))
        const message = data.error || `HTTP ${res.status}`
        if (res.status === 401 || res.status === 403) {
          // Bisa dicoba lagi setelah pengguna masuk dengan akun yang benar.
          await holdItem(item, message)
          failed++
          continue
        }
        if (res.status >= 400 && res.status < 500) {
          // Ditolak permanen: tahan, jangan hapus, jangan hambat antrean lain.
          await holdItem(item, message, true)
          failed++
          continue
        }
        currentError = message
        await deferItem(item, message)
        failed++
      } catch {
        currentError = "Koneksi terputus saat menyinkronkan"
        await deferItem(item, "Koneksi terputus saat menyinkronkan")
        failed++
        break
      }
    }
  } finally {
    flushing = false
    await notify()
  }

  return { synced, failed }
}

export async function flushOutbox(): Promise<{ synced: number; failed: number }> {
  const lockManager = typeof navigator !== "undefined" ? navigator.locks : undefined
  if (lockManager && typeof lockManager.request === "function") {
    return lockManager.request("triks-outbox-flush", async () => flushInner())
  }
  if (flushing) return { synced: 0, failed: 0 }
  flushing = true
  try {
    return await flushInner()
  } finally {
    flushing = false
  }
}
