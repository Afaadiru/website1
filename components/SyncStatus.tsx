"use client"

import { useEffect, useState } from "react"
import { CheckCircle2, CloudOff, Loader2, RefreshCw, AlertTriangle } from "lucide-react"
import { flushOutbox, subscribeSync, type SyncState } from "@/lib/sync-queue"
import { useNetworkStatus } from "@/hooks/useNetworkStatus"

export function SyncStatus() {
  const { isOnline } = useNetworkStatus()
  const [state, setState] = useState<SyncState>("synced")
  const [pendingCount, setPendingCount] = useState(0)
  const [lastError, setLastError] = useState<string | undefined>()

  useEffect(() => {
    return subscribeSync((info) => {
      setState(info.state)
      setPendingCount(info.pendingCount)
      setLastError(info.lastError)
    })
  }, [])

  const handleRetry = () => {
    if (!isOnline) return
    void flushOutbox()
  }

  return (
    <div className="inline-flex flex-wrap items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-medium text-slate-700">
      {state === "syncing" ? (
        <>
          <Loader2 size={14} className="animate-spin text-sky-600" aria-hidden="true" />
          <span>Menyinkronkan... ({pendingCount})</span>
        </>
      ) : state === "error" ? (
        <>
          <AlertTriangle size={14} className="text-red-600" aria-hidden="true" />
          <span title={lastError}>Gagal sync ({pendingCount} tertunda)</span>
        </>
      ) : state === "saved-local" || pendingCount > 0 ? (
        <>
          <CloudOff size={14} className="text-amber-600" aria-hidden="true" />
          <span>Tersimpan lokal ({pendingCount} menunggu sinyal)</span>
        </>
      ) : (
        <>
          <CheckCircle2 size={14} className="text-emerald-600" aria-hidden="true" />
          <span>Tersinkron</span>
        </>
      )}

      {pendingCount > 0 && (
        <button
          type="button"
          onClick={handleRetry}
          disabled={!isOnline || state === "syncing"}
          title={!isOnline ? "Butuh internet untuk fitur ini" : "Sinkronkan ulang sekarang"}
          className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RefreshCw size={11} aria-hidden="true" />
          <span>{state === "syncing" ? "Proses" : "Sync"}</span>
        </button>
      )}
    </div>
  )
}
