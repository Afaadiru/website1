"use client"

import { useCallback, useEffect, useState } from "react"
import { useSession } from "next-auth/react"
import { useNetworkStatus } from "@/hooks/useNetworkStatus"
import { clearCachedOwner, readCachedOwner, writeCachedOwner } from "@/lib/identity"
import { timeoutSignal } from "@/lib/fetch-timeout"

export type PointsStoreState = {
  points: number
  pendingPoints: number
  awardedKeys: string[]
  updatedAt: number
}

const DEFAULT_STATE: PointsStoreState = {
  points: 0,
  pendingPoints: 0,
  awardedKeys: [],
  updatedAt: 0,
}

const POINTS_EVENT = "triks-points-updated"

function storageKeyFor(userId: string) {
  return `triks_points_${userId}`
}

function readPoints(userId: string): PointsStoreState {
  if (typeof window === "undefined") return DEFAULT_STATE
  try {
    const raw = window.localStorage.getItem(storageKeyFor(userId))
    if (!raw) return DEFAULT_STATE
    const parsed = JSON.parse(raw) as Partial<PointsStoreState>
    return {
      points: Number(parsed.points) || 0,
      pendingPoints: Number(parsed.pendingPoints) || 0,
      awardedKeys: Array.isArray(parsed.awardedKeys) ? parsed.awardedKeys : [],
      updatedAt: Number(parsed.updatedAt) || 0,
    }
  } catch {
    return DEFAULT_STATE
  }
}

function writePoints(userId: string, next: PointsStoreState) {
  if (typeof window === "undefined") return
  try {
    window.localStorage.setItem(storageKeyFor(userId), JSON.stringify(next))
    window.dispatchEvent(new CustomEvent(POINTS_EVENT, { detail: { userId, next } }))
  } catch {
    // Abaikan jika storage penuh
  }
}

async function pushPoints(total: number): Promise<boolean> {
  try {
    const res = await fetch("/api/points", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ points: total }),
    })
    return res.ok
  } catch {
    return false
  }
}

export function useUserPoints() {
  const { data: session, status } = useSession()
  const { isOnline } = useNetworkStatus()

  const sessionName = session?.user?.email || session?.user?.name || null
  // Identitas server (nama pengguna yang tersimpan di database) diutamakan.
  const [serverUser, setServerUser] = useState<{ username: string; points: number } | null>(null)
  const [cachedOwner, setCachedOwner] = useState<string | null>(null)
  const [identitySettled, setIdentitySettled] = useState(false)
  // userId poin mempertahankan perilaku lama (tamu digabung saat login).
  const userId = serverUser?.username || sessionName || "guest"
  // Pemilik sesi tryout/outbox harus stabil saat offline dan terpisah per akun.
  const ownerId = serverUser?.username || cachedOwner || sessionName || "guest"

  const [state, setState] = useState<PointsStoreState>(DEFAULT_STATE)

  useEffect(() => {
    setCachedOwner(readCachedOwner())
  }, [])

  useEffect(() => {
    setState(readPoints(userId))

    const onUpdated = (e: Event) => {
      const detail = (e as CustomEvent<{ userId: string; next: PointsStoreState }>).detail
      if (!detail || detail.userId === userId) {
        setState(readPoints(userId))
      }
    }
    window.addEventListener(POINTS_EVENT, onUpdated)
    window.addEventListener("storage", onUpdated)
    return () => {
      window.removeEventListener(POINTS_EVENT, onUpdated)
      window.removeEventListener("storage", onUpdated)
    }
  }, [userId])

  // Ambil identitas dari server, lalu gabungkan poin lokal dengan poin tersimpan.
  useEffect(() => {
    if (!isOnline) {
      setIdentitySettled(true)
      return
    }
    setIdentitySettled(false)
    let active = true
    fetch("/api/points", { cache: "no-store", signal: timeoutSignal(6000) })
      .then((r) => r.json())
      .then((data: { authenticated?: boolean; username?: string; points?: number }) => {
        if (!active) return
        if (!data?.authenticated || !data.username) {
          // Server online menyatakan tidak ada sesi: jangan tampilkan sesi akun lama.
          clearCachedOwner()
          setCachedOwner(null)
          setServerUser(null)
          return
        }
        const username = String(data.username)
        const serverPoints = Number(data.points) || 0
        setServerUser({ username, points: serverPoints })
        setCachedOwner(username)
        writeCachedOwner(username)

        const local = readPoints(username)
        const guest = readPoints("guest")
        // Pindahkan poin yang sempat tercatat sebagai tamu (mis. sebelum sesi terbaca).
        const localTotal = Math.max(local.points, guest.points)
        const awardedKeys = Array.from(new Set([...local.awardedKeys, ...guest.awardedKeys]))

        if (localTotal > serverPoints) {
          const merged: PointsStoreState = {
            points: localTotal,
            pendingPoints: 0,
            awardedKeys,
            updatedAt: Date.now(),
          }
          writePoints(username, merged)
          setState(merged)
          void pushPoints(localTotal)
        } else if (serverPoints > local.points) {
          const merged: PointsStoreState = {
            ...local,
            points: serverPoints,
            pendingPoints: 0,
            awardedKeys,
            updatedAt: Date.now(),
          }
          writePoints(username, merged)
          setState(merged)
        }
      })
      .catch(() => {})
      .then(() => {
        if (active) setIdentitySettled(true)
      })
    return () => {
      active = false
    }
  }, [isOnline, status])

  // Saat kembali online, sinkronkan antrean poin lokal ke server.
  useEffect(() => {
    if (!isOnline || !serverUser) return
    if (state.pendingPoints <= 0) return
    const current = readPoints(userId)
    if (current.pendingPoints <= 0) return
    let active = true
    void pushPoints(current.points).then((ok) => {
      if (!active || !ok) return
      const synced: PointsStoreState = {
        ...current,
        pendingPoints: 0,
        updatedAt: Date.now(),
      }
      writePoints(userId, synced)
      setState(synced)
    })
    return () => {
      active = false
    }
  }, [isOnline, serverUser, state.pendingPoints, userId])

  /**
   * Tambah poin belajar (default +10).
   * Jika `uniqueKey` diberikan dan sudah pernah diklaim, tidak menambah ganda.
   */
  const addPoints = useCallback(
    (amount = 10, uniqueKey?: string): { added: boolean; total: number } => {
      const current = readPoints(userId)
      if (uniqueKey && current.awardedKeys.includes(uniqueKey)) {
        return { added: false, total: current.points }
      }

      const offline = typeof navigator !== "undefined" ? !navigator.onLine || !isOnline : !isOnline
      const next: PointsStoreState = {
        points: current.points + amount,
        pendingPoints: offline ? current.pendingPoints + amount : 0,
        awardedKeys: uniqueKey ? [...current.awardedKeys, uniqueKey] : current.awardedKeys,
        updatedAt: Date.now(),
      }
      writePoints(userId, next)
      setState(next)
      if (!offline && serverUser) {
        void pushPoints(next.points)
      }
      return { added: true, total: next.points }
    },
    [isOnline, userId, serverUser]
  )

  return {
    userId,
    ownerId,
    identityReady: identitySettled || !isOnline,
    isAuthenticated: Boolean(serverUser) || status === "authenticated",
    currentName: serverUser?.username || sessionName || "Kamu",
    points: state.points,
    pendingPoints: state.pendingPoints,
    awardedKeys: state.awardedKeys,
    isStoredLocallyOnly: !isOnline || state.pendingPoints > 0,
    addPoints,
  }
}
