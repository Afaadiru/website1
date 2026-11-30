"use client"

import { useEffect, useRef, useState } from "react"
import { subscribeSync, type SyncState } from "@/lib/sync-queue"

export type SyncSnapshot = {
  state: SyncState
  pendingCount: number
  lastError?: string
  /** true bila sinkronisasi berjalan lebih lama dari ambang (koneksi lemot). */
  isSyncingSlow: boolean
}

/** Sinkronisasi yang lebih lama dari ini dianggap lemot dan perlu diberi tahu. */
export const SLOW_SYNC_MS = 2500

/**
 * Pantau antrean sinkronisasi dan tandai proses yang berjalan terlalu lama.
 * Selama sinkronisasi masih cepat, UI status tidak perlu muncul sama sekali.
 */
export function useSyncSnapshot(): SyncSnapshot {
  const [snapshot, setSnapshot] = useState<Omit<SyncSnapshot, "isSyncingSlow">>({
    state: "synced",
    pendingCount: 0,
  })
  const [isSyncingSlow, setIsSyncingSlow] = useState(false)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    return subscribeSync(({ state, pendingCount, lastError }) => {
      setSnapshot({ state, pendingCount, lastError })
    })
  }, [])

  useEffect(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }

    if (snapshot.state !== "syncing") {
      setIsSyncingSlow(false)
      return
    }

    timerRef.current = window.setTimeout(() => setIsSyncingSlow(true), SLOW_SYNC_MS)
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
        timerRef.current = null
      }
    }
  }, [snapshot.state])

  return { ...snapshot, isSyncingSlow }
}
