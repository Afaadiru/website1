"use client"

import { useEffect, useRef, useState } from "react"
import { Wifi, WifiOff, Gauge, RefreshCw, DatabaseZap } from "lucide-react"
import { useNetworkStatus } from "@/hooks/useNetworkStatus"
import { getMeta, setMeta } from "@/lib/db"
import { flushOutbox } from "@/lib/sync-queue"

export function OfflineBanner({
  dataSaver,
  onToggleDataSaver,
}: {
  dataSaver?: boolean
  onToggleDataSaver?: (next: boolean) => void
}) {
  const { isOnline, isSlow, lastOnlineAt, effectiveType, saveData, checkNow } = useNetworkStatus()
  const [reconnectedToast, setReconnectedToast] = useState(false)
  const [localDataSaver, setLocalDataSaver] = useState(false)
  const prevOnlineRef = useRef<boolean | null>(null)

  const activeDataSaver = dataSaver ?? localDataSaver

  useEffect(() => {
    void getMeta<boolean>("dataSaver", saveData).then((val) => {
      setLocalDataSaver(val)
    })
  }, [saveData])

  useEffect(() => {
    if (prevOnlineRef.current === false && isOnline) {
      setReconnectedToast(true)
      void flushOutbox()
      const timer = window.setTimeout(() => setReconnectedToast(false), 4500)
      return () => window.clearTimeout(timer)
    }
    prevOnlineRef.current = isOnline
  }, [isOnline])

  const toggleSaver = () => {
    const next = !activeDataSaver
    setLocalDataSaver(next)
    void setMeta("dataSaver", next)
    onToggleDataSaver?.(next)
  }

  const lastTimeText = lastOnlineAt
    ? new Date(lastOnlineAt).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })
    : "belum tercatat"

  return (
    <div
      role="status"
      aria-live="polite"
      className="w-full border-b px-3 py-2 text-xs sm:text-sm"
      style={{
        backgroundColor: !isOnline ? "#451a03" : isSlow ? "#422006" : "#052e16",
        borderColor: !isOnline ? "#b45309" : isSlow ? "#a16207" : "#166534",
        color: "#f8fafc",
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {!isOnline ? (
            <WifiOff size={15} className="shrink-0 text-amber-300" aria-hidden="true" />
          ) : isSlow ? (
            <Gauge size={15} className="shrink-0 text-yellow-300" aria-hidden="true" />
          ) : (
            <Wifi size={15} className="shrink-0 text-emerald-300" aria-hidden="true" />
          )}
          <span>
            {!isOnline
              ? `Mode Offline — materi tersimpan & kuis tetap bisa dikerjakan (online terakhir: ${lastTimeText})`
              : reconnectedToast
                ? "Koneksi kembali! Menyinkronkan data..."
                : isSlow
                  ? `Koneksi lambat (${effectiveType !== "unknown" ? effectiveType.toUpperCase() : "2G/3G"}) — prioritas cache lokal aktif`
                  : "Online — progres tersimpan lokal & otomatis tersinkron"}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleSaver}
            title="Matikan auto-load gambar/media besar untuk menghemat kuota"
            className="inline-flex items-center gap-1 rounded-md border px-2 py-1 text-xs font-medium"
            style={{
              borderColor: activeDataSaver ? "#22c55e" : "rgba(255,255,255,0.22)",
              backgroundColor: activeDataSaver ? "rgba(34,197,94,0.2)" : "rgba(0,0,0,0.2)",
              color: "#f8fafc",
            }}
          >
            <DatabaseZap size={13} aria-hidden="true" />
            <span>Hemat Kuota: {activeDataSaver ? "ON" : "OFF"}</span>
          </button>

          <button
            type="button"
            onClick={() => void checkNow()}
            title="Periksa ulang koneksi"
            className="inline-flex items-center gap-1 rounded-md border border-white/20 bg-black/20 px-2 py-1 text-xs text-white"
          >
            <RefreshCw size={12} aria-hidden="true" />
            <span className="hidden sm:inline">Cek sinyal</span>
          </button>
        </div>
      </div>
    </div>
  )
}
