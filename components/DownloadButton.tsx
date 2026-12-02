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
  const [error, setError] = useState<string | null>(null)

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
    setError(null)
    try {
      if ((kind === "materi" || kind === "diktat") && textPayload !== undefined) {
        const saved = await saveTextBundleOffline({ id, title, kind, payload: textPayload })
        updateRecord(saved)
      } else if (mediaUrl && (kind === "pdf" || kind === "media")) {
        if (!isOnline) {
          setError("Butuh internet untuk mengunduh file ini.")
          return
        }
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
    } catch {
      setError("Gagal menyimpan ke penyimpanan lokal. Periksa ruang penyimpanan perangkat.")
    } finally {
      setBusy(false)
    }
  }

  const handlePause = async () => {
    await pauseMediaDownload(id)
    setBusy(false)
  }

  const handleRemove = async () => {
    try {
      await removeOfflineDownload(id, mediaUrl)
      updateRecord(undefined)
      setError(null)
    } catch {
      setError("Salinan lokal gagal dihapus.")
    }
  }

  const isCompleted = record?.status === "completed"
  const isDownloading = record?.status === "downloading"
  const isPaused = record?.status === "paused"
  const needsInternet = Boolean(mediaUrl) && !isOnline && !isCompleted
  const isTextSummary = kind === "materi" || kind === "diktat"

  const totalSize = record?.sizeBytes || estimatedBytes
  const progressPct =
    totalSize > 0 && record?.receivedBytes
      ? Math.min(100, Math.round((record.receivedBytes / totalSize) * 100))
      : 0

  if (isCompleted) {
    return (
      <div className="download-wrap">
        <div className="download-actions">
          <span className="download-badge is-done">
            <Check size={13} aria-hidden="true" />
            {isTextSummary ? "Ringkasan tersimpan" : "Tersedia offline"} ({formatBytes(record.sizeBytes)})
          </span>
          <button
            type="button"
            onClick={() => void handleRemove()}
            title="Hapus salinan lokal untuk menghemat penyimpanan"
            className="download-remove"
          >
            <Trash2 size={12} aria-hidden="true" />
            <span>Hapus</span>
          </button>
        </div>
        <p className="download-hint">
          {isTextSummary
            ? "Ringkasan ini disimpan di perangkat. Membaca bab tetap memakai cache aplikasi."
            : "File tersimpan untuk dibuka tanpa internet."}
        </p>
        {error && (
          <p className="download-error" role="alert">
            {error}
          </p>
        )}
      </div>
    )
  }

  return (
    <div className="download-wrap">
      <div className="download-actions">
        <span className="download-hint">
          {isTextSummary ? "Belum disimpan" : "Belum diunduh"} (~{formatBytes(totalSize)})
        </span>

        {isDownloading ? (
          <button type="button" onClick={() => void handlePause()} className="download-button is-paused">
            <Pause size={13} aria-hidden="true" />
            <span>Jeda ({progressPct}%)</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => void handleDownload()}
            disabled={needsInternet || busy}
            title={
              needsInternet
                ? "Butuh internet untuk mengunduh file ini"
                : isTextSummary
                  ? "Simpan salinan ringkasan di perangkat"
                  : "Unduh untuk dibuka tanpa internet"
            }
            className="download-button"
          >
            {isPaused ? <Play size={13} aria-hidden="true" /> : <Download size={13} aria-hidden="true" />}
            <span>
              {isPaused
                ? `Lanjutkan (${progressPct}%)`
                : isTextSummary
                  ? "Simpan ringkasan"
                  : "Unduh untuk offline"}
            </span>
          </button>
        )}
      </div>

      {(isDownloading || isPaused) && (
        <div className="download-progress" aria-label="Progres unduhan">
          <div style={{ width: `${progressPct}%` }} />
        </div>
      )}
      {needsInternet && (
        <p className="download-hint">Unduhan file membutuhkan internet.</p>
      )}
      {error && (
        <p className="download-error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
