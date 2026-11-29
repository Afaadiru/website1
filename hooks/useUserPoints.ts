"use client"

import { useCallback, useEffect, useState } from "react"
import { useSession } from "next-auth/react"
import { useNetworkStatus } from "@/hooks/useNetworkStatus"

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

export function useUserPoints() {
  const { data: session, status } = useSession()
  const { isOnline } = useNetworkStatus()

  const userId = session?.user?.email || session?.user?.name || "guest"
  const [state, setState] = useState<PointsStoreState>(DEFAULT_STATE)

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

  // Saat kembali online, sinkronkan antrean poin lokal
  useEffect(() => {
    if (!isOnline || state.pendingPoints <= 0) return
    const current = readPoints(userId)
    if (current.pendingPoints > 0) {
      const synced: PointsStoreState = {
        ...current,
        pendingPoints: 0,
        updatedAt: Date.now(),
      }
      writePoints(userId, synced)
      setState(synced)
    }
  }, [isOnline, state.pendingPoints, userId])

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
      return { added: true, total: next.points }
    },
    [isOnline, userId]
  )

  return {
    userId,
    isAuthenticated: status === "authenticated",
    points: state.points,
    pendingPoints: state.pendingPoints,
    awardedKeys: state.awardedKeys,
    isStoredLocallyOnly: !isOnline || state.pendingPoints > 0,
    addPoints,
  }
}
