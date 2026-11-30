"use client"

import { CloudOff, Loader2, RefreshCw, AlertTriangle, WifiOff } from "lucide-react"
import { flushOutbox } from "@/lib/sync-queue"
import { useNetworkStatus } from "@/hooks/useNetworkStatus"
import { useSyncSnapshot } from "@/hooks/useSyncSnapshot"

/**
 * Badge status di navbar.
 *
 * Saat semuanya normal (online, tidak ada antrean, sinkronisasi selesai)
 * komponen ini tidak menampilkan apa pun. Badge hanya muncul saat offline,
 * gagal sync, ada data tertunda, atau sinkronisasi berjalan lama (lemot).
 */
export function SyncStatus() {
  const { isOnline } = useNetworkStatus()
  const { state, pendingCount, lastError, isSyncingSlow } = useSyncSnapshot()

  const hasPending = pendingCount > 0
  const show = !isOnline || state === "error" || state === "saved-local" || hasPending || isSyncingSlow

  const handleRetry = () => {
    if (!isOnline) return
    void flushOutbox()
  }

  const content = !isOnline ? (
    <>
      <WifiOff size={14} className="text-amber-600" aria-hidden="true" />
      <span>Offline</span>
    </>
  ) : state === "error" ? (
    <>
      <AlertTriangle size={14} className="text-red-600" aria-hidden="true" />
      <span title={lastError}>Gagal sync ({pendingCount} tertunda)</span>
    </>
  ) : isSyncingSlow ? (
    <>
      <Loader2 size={14} className="animate-spin text-amber-600" aria-hidden="true" />
      <span>Koneksi lambat, menyinkronkan…</span>
    </>
  ) : (
    <>
      <CloudOff size={14} className="text-amber-600" aria-hidden="true" />
      <span>Tersimpan lokal ({pendingCount} menunggu sinyal)</span>
    </>
  )

  return (
    <div
      aria-live="polite"
      aria-hidden={!show}
      className={`max-w-xs overflow-hidden transition-all duration-300 ease-out ${
        show ? "max-h-12 opacity-100" : "pointer-events-none max-h-0 max-w-0 opacity-0"
      }`}
    >
      <div className="inline-flex flex-wrap items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
        {content}

        {hasPending && (
          <button
            type="button"
            tabIndex={show ? 0 : -1}
            onClick={handleRetry}
            disabled={!isOnline || state === "syncing"}
            title={!isOnline ? "Butuh internet untuk fitur ini" : "Sinkronkan ulang sekarang"}
            className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <RefreshCw size={11} aria-hidden="true" />
            <span>{state === "syncing" ? "Proses" : "Sync"}</span>
          </button>
        )}
      </div>
    </div>
  )
}
