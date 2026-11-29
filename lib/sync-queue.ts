/**
 * Outbox Pattern & Background Sync untuk Triks
 * Prinsip:
 * - Data user (progres, jawaban kuis, hasil tryout) disimpan lokal dulu di IndexedDB.
 * - Semua aksi tulis masuk ke `outbox`, lalu dikirim ke server saat online.
 * - Resolusi konflik:
 *   • Progres & jawaban user -> Client-wins (jangan pernah menimpa jawaban lokal user).
 *   • Data referensi/ranking -> Server-wins.
 */

import { dbDelete, dbGet, dbGetAll, dbPut, type LocalAttemptRecord, type OutboxItem } from "./db"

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

  // Daftarkan Background Sync jika didukung browser (Chrome Android, dll.)
  if (typeof navigator !== "undefined" && "serviceWorker" in navigator) {
    try {
      const reg = await navigator.serviceWorker.ready
      const syncReg = reg as ServiceWorkerRegistration & { sync?: { register: (tag: string) => Promise<void> } }
      if (syncReg.sync) {
        await syncReg.sync.register("triks-sync-outbox")
      }
    } catch {
      // Safari iOS tidak mendukung Background Sync API -> fallback ke flush saat online/fokus
    }
  }

  return entry
}

export async function flushOutbox(): Promise<{ synced: number; failed: number }> {
  if (flushing) return { synced: 0, failed: 0 }
  if (typeof navigator !== "undefined" && !navigator.onLine) {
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
      try {
        const res = await fetch(item.url, {
          method: item.method,
          headers: { "Content-Type": "application/json" },
          body: item.body,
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
        } else {
          const data = await res.json().catch(() => ({}))
          const msg = data.error || `HTTP ${res.status}`
          await dbPut("outbox", { ...item, retries: item.retries + 1, lastError: msg })
          currentError = msg
          failed++
        }
      } catch {
        await dbPut("outbox", { ...item, retries: item.retries + 1, lastError: "Koneksi terputus" })
        currentError = "Koneksi terputus saat menyinkronkan"
        failed++
        break // Hentikan loop jika jaringan terputus agar hemat baterai & kuota
      }
    }
  } finally {
    flushing = false
    await notify()
  }

  return { synced, failed }
}
