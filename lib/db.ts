/**
 * Wrapper IndexedDB native ultra-ringan (~3 KB, tanpa dependency eksternal)
 * untuk perangkat low-end (RAM 1-2GB).
 */

const DB_NAME = "triks-offline-db"
const DB_VERSION = 1

export type ProgressRecord = {
  key: string // `${courseId}::${chapter}`
  courseId: string
  chapter: string
  curriculum: string
  level: string
  completed: boolean
  lastQuestionIndex: number
  updatedAt: number
}

export type LocalAttemptRecord = {
  id: string
  section: string
  courseId: string
  chapter: string
  score: number
  total: number
  durationSec: number
  answers: Record<number, number>
  synced: boolean
  createdAt: number
}

export type OutboxItem = {
  id: string
  url: string
  method: "POST" | "PUT"
  body: string
  attemptId?: string
  createdAt: number
  retries: number
  lastError?: string
}

export type DownloadRecord = {
  id: string // `${kind}:${courseId}:${chapter}` atau URL
  title: string
  kind: "materi" | "diktat" | "pdf" | "media"
  status: "idle" | "downloading" | "paused" | "completed" | "error"
  sizeBytes: number
  receivedBytes: number
  url?: string
  payload?: unknown
  updatedAt: number
}

export type NoteRecord = {
  key: string // `${courseId}::${chapter}`
  content: string
  updatedAt: number
}

type StoreName = "progress" | "attempts" | "outbox" | "downloads" | "notes" | "meta"

let dbPromise: Promise<IDBDatabase> | null = null

function openDB(): Promise<IDBDatabase> {
  if (typeof indexedDB === "undefined") {
    return Promise.reject(new Error("IndexedDB tidak tersedia"))
  }
  if (dbPromise) return dbPromise

  dbPromise = new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION)
    req.onupgradeneeded = () => {
      const db = req.result
      if (!db.objectStoreNames.contains("progress")) {
        db.createObjectStore("progress", { keyPath: "key" })
      }
      if (!db.objectStoreNames.contains("attempts")) {
        const s = db.createObjectStore("attempts", { keyPath: "id" })
        s.createIndex("createdAt", "createdAt", { unique: false })
      }
      if (!db.objectStoreNames.contains("outbox")) {
        const s = db.createObjectStore("outbox", { keyPath: "id" })
        s.createIndex("createdAt", "createdAt", { unique: false })
      }
      if (!db.objectStoreNames.contains("downloads")) {
        db.createObjectStore("downloads", { keyPath: "id" })
      }
      if (!db.objectStoreNames.contains("notes")) {
        db.createObjectStore("notes", { keyPath: "key" })
      }
      if (!db.objectStoreNames.contains("meta")) {
        db.createObjectStore("meta", { keyPath: "key" })
      }
    }
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => {
      dbPromise = null
      reject(req.error)
    }
  })

  return dbPromise
}

async function withStore<T>(
  storeName: StoreName,
  mode: IDBTransactionMode,
  fn: (store: IDBObjectStore) => IDBRequest<T>
): Promise<T> {
  const db = await openDB()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, mode)
    const store = tx.objectStore(storeName)
    const req = fn(store)
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

export async function dbGet<T>(store: StoreName, key: string): Promise<T | undefined> {
  try {
    return await withStore<T | undefined>(store, "readonly", (s) => s.get(key))
  } catch {
    return undefined
  }
}

export async function dbPut<T>(store: StoreName, value: T): Promise<void> {
  await withStore(store, "readwrite", (s) => s.put(value))
}

export async function dbDelete(store: StoreName, key: string): Promise<void> {
  await withStore(store, "readwrite", (s) => s.delete(key))
}

export async function dbGetAll<T>(store: StoreName): Promise<T[]> {
  try {
    return await withStore<T[]>(store, "readonly", (s) => s.getAll())
  } catch {
    return []
  }
}

export async function getMeta<T>(key: string, fallback: T): Promise<T> {
  const rec = await dbGet<{ key: string; value: T }>("meta", key)
  return rec ? rec.value : fallback
}

export async function setMeta<T>(key: string, value: T): Promise<void> {
  await dbPut("meta", { key, value })
}
