"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { getMeta, setMeta } from "@/lib/db"

export type NetworkStatus = {
  isOnline: boolean
  isSlow: boolean
  lastOnlineAt: number | null
  effectiveType: string
  saveData: boolean
  checkNow: () => Promise<boolean>
}

type NetworkInformationLike = {
  effectiveType?: string
  saveData?: boolean
  addEventListener?: (type: string, listener: () => void) => void
  removeEventListener?: (type: string, listener: () => void) => void
}

function getConnection(): NetworkInformationLike | undefined {
  if (typeof navigator === "undefined") return undefined
  const nav = navigator as Navigator & {
    connection?: NetworkInformationLike
    mozConnection?: NetworkInformationLike
    webkitConnection?: NetworkInformationLike
  }
  return nav.connection || nav.mozConnection || nav.webkitConnection
}

export function useNetworkStatus(): NetworkStatus {
  // Render awal harus sama di server dan klien. Node punya `navigator` tetapi
  // `navigator.onLine` undefined, sehingga membaca nilainya saat SSR memicu
  // hydration mismatch. Sinkronkan status sebenarnya setelah mount.
  const [isOnline, setIsOnline] = useState<boolean>(true)
  const [isSlow, setIsSlow] = useState<boolean>(false)
  const [lastOnlineAt, setLastOnlineAt] = useState<number | null>(null)
  const [effectiveType, setEffectiveType] = useState<string>("unknown")
  const [saveData, setSaveData] = useState<boolean>(false)
  const checkingRef = useRef(false)

  useEffect(() => {
    void getMeta<number | null>("lastOnlineAt", null).then((val) => {
      if (val) setLastOnlineAt(val)
    })
  }, [])

  const updateConnectionMeta = useCallback(() => {
    const conn = getConnection()
    const eff = conn?.effectiveType || "unknown"
    const sd = Boolean(conn?.saveData)
    setEffectiveType(eff)
    setSaveData(sd)
    if (eff === "slow-2g" || eff === "2g" || eff === "3g") {
      setIsSlow(true)
    }
  }, [])

  const checkNow = useCallback(async (): Promise<boolean> => {
    if (checkingRef.current) return isOnline
    if (typeof navigator !== "undefined" && !navigator.onLine) {
      setIsOnline(false)
      return false
    }

    checkingRef.current = true
    const controller = new AbortController()
    const timer = window.setTimeout(() => controller.abort(), 3000)
    const start = performance.now()

    try {
      const res = await fetch(`/api/ping?t=${Date.now()}`, {
        method: "HEAD",
        cache: "no-store",
        signal: controller.signal,
      })
      const rtt = performance.now() - start
      const ok = res.ok
      setIsOnline(ok)

      const conn = getConnection()
      const eff = conn?.effectiveType || "unknown"
      setIsSlow(rtt > 1200 || eff === "slow-2g" || eff === "2g" || eff === "3g")

      if (ok) {
        const now = Date.now()
        setLastOnlineAt(now)
        void setMeta("lastOnlineAt", now)
      }
      return ok
    } catch {
      // navigator.onLine bisa bohong saat sinyal putus-nyambung
      setIsOnline(false)
      setIsSlow(true)
      return false
    } finally {
      window.clearTimeout(timer)
      checkingRef.current = false
    }
  }, [isOnline])

  useEffect(() => {
    updateConnectionMeta()
    void checkNow()

    const handleOnline = () => {
      setIsOnline(true)
      // Bersihkan status "lambat" dari masa offline; checkNow akan menilai ulang.
      setIsSlow(false)
      void checkNow()
    }
    const handleOffline = () => {
      setIsOnline(false)
    }

    window.addEventListener("online", handleOnline)
    window.addEventListener("offline", handleOffline)

    const conn = getConnection()
    conn?.addEventListener?.("change", updateConnectionMeta)

    // Ping ringan berkala setiap 30 detik hanya saat tab aktif
    const interval = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        void checkNow()
      }
    }, 30000)

    return () => {
      window.removeEventListener("online", handleOnline)
      window.removeEventListener("offline", handleOffline)
      conn?.removeEventListener?.("change", updateConnectionMeta)
      window.clearInterval(interval)
    }
  }, [checkNow, updateConnectionMeta])

  return { isOnline, isSlow, lastOnlineAt, effectiveType, saveData, checkNow }
}
