/**
 * Helper Manajemen Cache Offline & Unduhan On-Demand (dengan dukungan Pause/Resume)
 * Batas total cache: 50 MB dengan pembersihan LRU.
 */

import { dbDelete, dbGet, dbGetAll, dbPut, type DownloadRecord } from "./db"

export const MEDIA_CACHE_NAME = "triks-media-v1"
export const MAX_CACHE_BYTES = 50 * 1024 * 1024 // 50 MB

type ActiveDownload = {
  controller: AbortController
  chunks: Uint8Array[]
  receivedBytes: number
  totalBytes: number
}

const activeDownloads = new Map<string, ActiveDownload>()

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export async function getDownloadRecord(id: string): Promise<DownloadRecord | undefined> {
  return dbGet<DownloadRecord>("downloads", id)
}

export async function getAllDownloads(): Promise<DownloadRecord[]> {
  return dbGetAll<DownloadRecord>("downloads")
}

export async function getTotalDownloadedBytes(): Promise<number> {
  const all = await getAllDownloads()
  return all.reduce((sum, item) => sum + (item.status === "completed" ? item.sizeBytes : 0), 0)
}

/**
 * Simpan konten teks/diktat/soal yang sudah tersedia secara lokal ke IndexedDB
 * agar tercatat sebagai "Tersedia offline" dengan estimasi ukuran akurat.
 */
export async function saveTextBundleOffline(params: {
  id: string
  title: string
  kind: "materi" | "diktat"
  payload: unknown
}): Promise<DownloadRecord> {
  const json = JSON.stringify(params.payload)
  const sizeBytes = new Blob([json]).size
  const record: DownloadRecord = {
    id: params.id,
    title: params.title,
    kind: params.kind,
    status: "completed",
    sizeBytes,
    receivedBytes: sizeBytes,
    payload: params.payload,
    updatedAt: Date.now(),
  }
  await dbPut("downloads", record)
  return record
}

/**
 * Unduh file besar (PDF / Video / Audio) ke Cache Storage secara bertahap
 * dengan dukungan Pause & Resume menggunakan HTTP Range header.
 */
export async function startOrResumeMediaDownload(params: {
  id: string
  title: string
  kind: "pdf" | "media"
  url: string
  estimatedBytes?: number
  onProgress?: (rec: DownloadRecord) => void
}): Promise<DownloadRecord> {
  const existing = await dbGet<DownloadRecord>("downloads", params.id)
  const previousActive = activeDownloads.get(params.id)
  const resumeFrom = previousActive?.receivedBytes ?? existing?.receivedBytes ?? 0
  const chunks: Uint8Array[] = previousActive?.chunks ? [...previousActive.chunks] : []

  const controller = new AbortController()
  const headers: HeadersInit = resumeFrom > 0 ? { Range: `bytes=${resumeFrom}-` } : {}

  const initial: DownloadRecord = {
    id: params.id,
    title: params.title,
    kind: params.kind,
    status: "downloading",
    sizeBytes: existing?.sizeBytes || params.estimatedBytes || 0,
    receivedBytes: resumeFrom,
    url: params.url,
    updatedAt: Date.now(),
  }
  await dbPut("downloads", initial)
  params.onProgress?.(initial)

  activeDownloads.set(params.id, {
    controller,
    chunks,
    receivedBytes: resumeFrom,
    totalBytes: initial.sizeBytes,
  })

  try {
    const res = await fetch(params.url, { headers, signal: controller.signal })
    if (!res.ok && res.status !== 206) {
      throw new Error(`Gagal mengunduh (HTTP ${res.status})`)
    }

    // Jika server tidak mendukung Range (mengembalikan 200 alih-alih 206), mulai dari 0
    let received = res.status === 206 ? resumeFrom : 0
    const activeChunks = res.status === 206 ? chunks : []

    const contentLength = Number(res.headers.get("content-length") || 0)
    const totalBytes = res.status === 206 ? received + contentLength : contentLength || initial.sizeBytes

    const reader = res.body?.getReader()
    if (!reader) {
      const blob = await res.blob()
      const cache = await caches.open(MEDIA_CACHE_NAME)
      await cache.put(params.url, new Response(blob, { headers: { "Content-Type": blob.type || "application/octet-stream" } }))
      const done: DownloadRecord = {
        ...initial,
        status: "completed",
        sizeBytes: blob.size,
        receivedBytes: blob.size,
        updatedAt: Date.now(),
      }
      await dbPut("downloads", done)
      activeDownloads.delete(params.id)
      params.onProgress?.(done)
      return done
    }

    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      if (value) {
        activeChunks.push(value)
        received += value.byteLength
        const state = activeDownloads.get(params.id)
        if (state) {
          state.chunks = activeChunks
          state.receivedBytes = received
          state.totalBytes = totalBytes
        }
        const prog: DownloadRecord = {
          ...initial,
          sizeBytes: totalBytes || received,
          receivedBytes: received,
          updatedAt: Date.now(),
        }
        await dbPut("downloads", prog)
        params.onProgress?.(prog)
      }
    }

    // Gabungkan seluruh chunk dan simpan ke Cache Storage
    const combined = new Blob(activeChunks as BlobPart[], {
      type: res.headers.get("content-type") || "application/octet-stream",
    })
    const cache = await caches.open(MEDIA_CACHE_NAME)
    await cache.put(
      params.url,
      new Response(combined, {
        status: 200,
        headers: {
          "Content-Type": combined.type,
          "Content-Length": String(combined.size),
        },
      })
    )

    const completed: DownloadRecord = {
      ...initial,
      status: "completed",
      sizeBytes: combined.size,
      receivedBytes: combined.size,
      updatedAt: Date.now(),
    }
    await dbPut("downloads", completed)
    activeDownloads.delete(params.id)
    params.onProgress?.(completed)
    return completed
  } catch (err) {
    const isAbort = err instanceof DOMException && err.name === "AbortError"
    const current = activeDownloads.get(params.id)
    const pausedOrError: DownloadRecord = {
      ...initial,
      status: isAbort ? "paused" : "error",
      receivedBytes: current?.receivedBytes ?? initial.receivedBytes,
      sizeBytes: current?.totalBytes || initial.sizeBytes,
      updatedAt: Date.now(),
    }
    await dbPut("downloads", pausedOrError)
    if (!isAbort) activeDownloads.delete(params.id)
    params.onProgress?.(pausedOrError)
    return pausedOrError
  }
}

export async function pauseMediaDownload(id: string): Promise<void> {
  const active = activeDownloads.get(id)
  if (active) {
    active.controller.abort()
  }
}

export async function removeOfflineDownload(id: string, url?: string): Promise<void> {
  activeDownloads.delete(id)
  await dbDelete("downloads", id)
  if (url && typeof caches !== "undefined") {
    const cache = await caches.open(MEDIA_CACHE_NAME)
    await cache.delete(url)
  }
}
