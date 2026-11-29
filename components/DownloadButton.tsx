"use client"

import { useEffect, useState } from "react"
import { Check, Download, Pause, Play, Trash2 } from "lucide-react"
import { useNetworkStatus } from "@/hooks/useNetworkStatus"
import {
  formatBytes,
  getDownloadRecord,
  pauseMediaDownload,
  removeOfflineDownload,
  saveTextBundleOffline,
  startOrResumeMediaDownload,
} from "@/lib/offline-cache"
import type { DownloadRecord } from "@/lib/db"

type DownloadButtonProps = {
  id: string
  title: string
  kind: "materi" | "diktat" | "pdf" | "media"
  estimatedBytes?: number
  /** Untuk materi/diktat berbasis data teks lokal */
  textPayload?: unknown
  /** Untuk file PDF/Video/Audio yang diunduh lewat URL */
  mediaUrl?: string
  onStatusChange?: (record: DownloadRecord | undefined) => void
}

export function DownloadButton({
  id,
  title,
  kind,
  estimatedBytes = 12 * 1024,
  textPayload,
  mediaUrl,
  onStatusChange,
}: DownloadButtonProps) {
  const { isOnline } = useNetworkStatus()
  const [record, setRecord] = useState<DownloadRecord | undefined>()
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    let active = true
    void getDownloadRecord(id).then((rec) => {
      if (active) setRecord(rec)
    })
    return () => {
      active = false
    }
  }, [id])

  const updateRecord = (next: DownloadRecord | undefined) => {
    setRecord(next)
    onStatusChange?.(next)
  }

  const handleDownload = async () => {
    if (busy) return
    setBusy(true)
    try {
      if ((kind === "materi" || kind === "diktat") && textPayload !== undefined) {
        const saved = await saveTextBundleOffline({ id, title, kind, payload: textPayload })
        updateRecord(saved)
      } else if (mediaUrl && (kind === "pdf" || kind === "media")) {
        if (!isOnline) return
        const saved = await startOrResumeMediaDownload({
          id,
          title,
          kind,
          url: mediaUrl,
          estimatedBytes,
          onProgress: updateRecord,
        })
        updateRecord(saved)
      }
    } finally {
      setBusy(false)
    }
  }

  const handlePause = async () => {
    await pauseMediaDownload(id)
    setBusy(false)
  }

  const handleRemove = async () => {
    await removeOfflineDownload(id, mediaUrl)
    updateRecord(undefined)
  }

  const isCompleted = record?.status === "completed"
  const isDownloading = record?.status === "downloading"
  const isPaused = record?.status === "paused"
  const needsInternet = Boolean(mediaUrl) && !isOnline && !isCompleted

  const totalSize = record?.sizeBytes || estimatedBytes
  const progressPct =
    totalSize > 0 && record?.receivedBytes
      ? Math.min(100, Math.round((record.receivedBytes / totalSize) * 100))
      : 0

  if (isCompleted) {
    return (
      <div className="inline-flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1 rounded-md border border-emerald-700/60 bg-emerald-950/60 px-2.5 py-1 text-xs font-medium text-emerald-300">
          <Check size={13} aria-hidden="true" />
          Tersedia offline ({formatBytes(record.sizeBytes)})
        </span>
        <button
          type="button"
          onClick={() => void handleRemove()}
          title="Hapus salinan offline untuk menghemat penyimpanan"
          className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-800/80 px-2 py-1 text-xs text-slate-300 hover:text-white"
        >
          <Trash2 size={12} aria-hidden="true" />
          <span>Hapus</span>
        </button>
      </div>
    )
  }

  return (
    <div className="inline-flex flex-col gap-1.5">
      <div className="inline-flex flex-wrap items-center gap-2">
        <span className="text-xs text-slate-400">⬇ Belum diunduh (~{formatBytes(totalSize)})</span>

        {isDownloading ? (
          <button
            type="button"
            onClick={() => void handlePause()}
            className="inline-flex items-center gap-1.5 rounded-md border border-amber-600/60 bg-amber-950/60 px-2.5 py-1 text-xs font-medium text-amber-200"
          >
            <Pause size={13} aria-hidden="true" />
            <span>Jeda ({progressPct}%)</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => void handleDownload()}
            disabled={needsInternet || busy}
            title={needsInternet ? "Butuh internet untuk fitur ini" : "Simpan untuk belajar tanpa internet"}
            className="inline-flex items-center gap-1.5 rounded-md border border-sky-600/60 bg-sky-950/70 px-2.5 py-1 text-xs font-medium text-sky-200 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPaused ? <Play size={13} aria-hidden="true" /> : <Download size={13} aria-hidden="true" />}
            <span>{isPaused ? `Lanjutkan (${progressPct}%)` : "Unduh untuk offline"}</span>
          </button>
        )}
      </div>

      {(isDownloading || isPaused) && (
        <div className="h-1.5 w-44 overflow-hidden rounded-full bg-slate-800" aria-label="Progres unduhan">
          <div
            className="h-full bg-sky-400 transition-all duration-150"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      )}
    </div>
  )
}
