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
  /** Pemilik item (username server atau "guest"). Item lama mungkin tidak punya. */
  owner?: string
  createdAt: number
  retries: number
  lastError?: string
  nextAttemptAt?: number
  lastAttemptAt?: number
  blocked?: boolean
  permanent?: boolean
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

export type DbResult<T> = { ok: true; value: T } | { ok: false; error: string }

function errorMessage(error: unknown): string {
  if (error instanceof Error && error.message) return error.message
  return "Penyimpanan lokal tidak tersedia."
}

/** Versi aman untuk UI: kegagalan IndexedDB tidak lagi ditelan diam-diam. */
export async function dbGetSafe<T>(store: StoreName, key: string): Promise<DbResult<T | undefined>> {
  try {
    const value = await withStore<T | undefined>(store, "readonly", (s) => s.get(key))
    return { ok: true, value }
  } catch (error) {
    return { ok: false, error: errorMessage(error) }
  }
}

export async function dbGetAllSafe<T>(store: StoreName): Promise<DbResult<T[]>> {
  try {
    const value = await withStore<T[]>(store, "readonly", (s) => s.getAll())
    return { ok: true, value }
  } catch (error) {
    return { ok: false, error: errorMessage(error) }
  }
}

export async function dbPutSafe<T>(store: StoreName, value: T): Promise<DbResult<void>> {
  try {
    await new Promise<void>((resolve, reject) => {
      void openDB()
        .then((db) => {
          const tx = db.transaction(store, "readwrite")
          tx.objectStore(store).put(value)
          tx.oncomplete = () => resolve()
          tx.onerror = () => reject(tx.error)
          tx.onabort = () => reject(tx.error)
        })
        .catch(reject)
    })
    return { ok: true, value: undefined }
  } catch (error) {
    return { ok: false, error: errorMessage(error) }
  }
}

/**
 * Baca-ubah-tulis atomik dalam satu transaksi. Dipakai untuk progres, catatan
 * sesi tryout, dan compare-and-set fase finalisasi agar dua tab tidak saling
 * menimpa tanpa sengaja.
 */
export async function dbUpdateSafe<T>(
  store: StoreName,
  key: string,
  updater: (current: T | undefined) => { value: T | null; changed?: boolean }
): Promise<DbResult<{ value: T | undefined; changed: boolean }>> {
  try {
    const result = await new Promise<{ value: T | undefined; changed: boolean }>((resolve, reject) => {
      void openDB()
        .then((db) => {
          const tx = db.transaction(store, "readwrite")
          const objectStore = tx.objectStore(store)
          const request = objectStore.get(key)
          let next: T | null = null
          let changed = false
          request.onsuccess = () => {
            const current = request.result as T | undefined
            const decision = updater(current)
            next = decision.value
            changed = decision.changed ?? true
            if (next !== null) objectStore.put(next)
          }
          request.onerror = () => reject(request.error)
          tx.oncomplete = () => resolve({ value: next ?? undefined, changed })
          tx.onerror = () => reject(tx.error)
          tx.onabort = () => reject(tx.error)
        })
        .catch(reject)
    })
    return { ok: true, value: result }
  } catch (error) {
    return { ok: false, error: errorMessage(error) }
  }
}

export async function getMeta<T>(key: string, fallback: T): Promise<T> {
  const rec = await dbGet<{ key: string; value: T }>("meta", key)
  return rec ? rec.value : fallback
}

export async function setMeta<T>(key: string, value: T): Promise<void> {
  await dbPut("meta", { key, value })
}
