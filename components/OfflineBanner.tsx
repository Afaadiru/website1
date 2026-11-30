"use client"

import { useEffect, useRef, useState } from "react"
import { WifiOff, Gauge, RefreshCw, DatabaseZap, Loader2, AlertTriangle } from "lucide-react"
import { useNetworkStatus } from "@/hooks/useNetworkStatus"
import { useSyncSnapshot } from "@/hooks/useSyncSnapshot"
import { getMeta, setMeta } from "@/lib/db"
import { flushOutbox } from "@/lib/sync-queue"

/**
 * Bar status koneksi di bagian atas.
 *
 * Bar hanya tampil ketika ada masalah: offline, koneksi lambat, atau
 * sinkronisasi berjalan terlalu lama. Pada kondisi normal bar disembunyikan
 * (dengan animasi tinggi + opacity), sehingga tidak memakan ruang layar.
 */
export function OfflineBanner({
  dataSaver,
  onToggleDataSaver,
}: {
  dataSaver?: boolean
  onToggleDataSaver?: (next: boolean) => void
}) {
  const { isOnline, isSlow, lastOnlineAt, effectiveType, saveData, checkNow } = useNetworkStatus()
  const { state, pendingCount, isSyncingSlow } = useSyncSnapshot()
  const [reconnectedToast, setReconnectedToast] = useState(false)
  const [localDataSaver, setLocalDataSaver] = useState(false)
  const prevOnlineRef = useRef<boolean | null>(null)

  const activeDataSaver = dataSaver ?? localDataSaver

  // Tampilkan bar hanya saat ada gangguan yang perlu diketahui user.
  // Hemat Kuota yang aktif juga ditampilkan agar tombolnya tetap bisa dimatikan.
  const hasProblem = !isOnline || isSlow || isSyncingSlow || state === "error"
  const showBanner = hasProblem || activeDataSaver || (reconnectedToast && pendingCount > 0)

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

  const message = !isOnline
    ? `Mode Offline — progres disimpan lokal & otomatis tersinkron saat online (online terakhir: ${lastTimeText})`
    : state === "error"
      ? `Gagal menyinkronkan ${pendingCount} data — akan dicoba lagi otomatis`
      : isSyncingSlow
        ? "Koneksi lambat — sedang menyinkronkan data…"
        : reconnectedToast && pendingCount > 0
          ? "Koneksi kembali! Menyinkronkan data…"
          : isSlow
            ? `Koneksi lambat (${effectiveType !== "unknown" ? effectiveType.toUpperCase() : "2G/3G"}) — prioritas cache lokal aktif`
            : "Mode Hemat Kuota aktif — gambar/video besar tidak dimuat otomatis"

  return (
    <div
      aria-hidden={!showBanner}
      className={`grid w-full overflow-hidden transition-all duration-300 ease-out ${
        showBanner ? "grid-rows-[1fr] opacity-100" : "pointer-events-none grid-rows-[0fr] opacity-0"
      }`}
    >
      <div className="min-h-0 overflow-hidden">
        <div
          role="status"
          aria-live="polite"
          className="w-full border-b px-3 py-2 text-xs sm:text-sm"
          style={{
            backgroundColor: !isOnline ? "#451a03" : hasProblem ? "#422006" : "#1e293b",
            borderColor: !isOnline ? "#b45309" : hasProblem ? "#a16207" : "#334155",
            color: "#f8fafc",
          }}
        >
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {!isOnline ? (
                <WifiOff size={15} className="shrink-0 text-amber-300" aria-hidden="true" />
              ) : state === "error" ? (
                <AlertTriangle size={15} className="shrink-0 text-amber-300" aria-hidden="true" />
              ) : isSyncingSlow ? (
                <Loader2 size={15} className="shrink-0 animate-spin text-amber-300" aria-hidden="true" />
              ) : isSlow ? (
                <Gauge size={15} className="shrink-0 text-amber-300" aria-hidden="true" />
              ) : (
                <DatabaseZap size={15} className="shrink-0 text-slate-300" aria-hidden="true" />
              )}
              <span>{message}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                tabIndex={showBanner ? 0 : -1}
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
                tabIndex={showBanner ? 0 : -1}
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
      </div>
    </div>
  )
}
