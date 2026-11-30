/**
 * Triks Offline-First Service Worker
 * Dirancang untuk koneksi lambat (2G/3G), putus-nyambung, dan kuota terbatas.
 *
 * STRATEGI CACHING PER ROUTE:
 * 1. App Shell (HTML inti, manifest, offline.html, ikon) -> Precache saat install
 * 2. /api/ping & /api/auth/*                            -> Network Only (tidak boleh stale)
 * 3. /api/* (selain ping & auth, mis. /api/attempts)    -> Network First (timeout 3 detik) -> fallback Cache
 * 4. /_next/static/*, /assets/*, font & CSS/JS statis   -> Cache First (long TTL)
 * 5. Gambar & materi teks                               -> Cache First (hemat kuota)
 * 6. Video / Audio / PDF                                -> Cache on Demand (hanya saat user klik "Unduh untuk offline")
 * 7. Navigasi halaman HTML                              -> Network First (timeout 3 detik) -> Cache -> /offline.html
 *
 * BATAS CACHE & EVICTION:
 * - Total batas cache runtime: 50 MB (50 * 1024 * 1024 bytes)
 * - Eviction: LRU (Least Recently Used) berdasarkan waktu akses terakhir di IndexedDB
 */

const CACHE_VERSION = "v3"
const SHELL_CACHE = `triks-shell-${CACHE_VERSION}`
const STATIC_CACHE = `triks-static-${CACHE_VERSION}`
const CONTENT_CACHE = `triks-content-${CACHE_VERSION}`
const API_CACHE = `triks-api-${CACHE_VERSION}`
const MEDIA_CACHE = `triks-media-${CACHE_VERSION}`

const ALL_CACHES = [SHELL_CACHE, STATIC_CACHE, CONTENT_CACHE, API_CACHE, MEDIA_CACHE]
const MAX_CACHE_BYTES = 50 * 1024 * 1024 // 50 MB
const NETWORK_TIMEOUT_MS = 3000

const PRECACHE_URLS = [
  "/",
  "/materi",
  "/diktat",
  "/bank-soal",
  "/tryout",
  "/ranking",
  "/offline.html",
  "/manifest.json",
  "/brand/triks-mark.svg",
  "/icons/icon.svg",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/icon-maskable-512.png",
]

// --- Lightweight LRU metadata in IndexedDB ---
const LRU_DB_NAME = "triks-sw-meta"
const LRU_STORE = "lru"

function openLruDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(LRU_DB_NAME, 1)
    req.onupgradeneeded = () => {
      const db = req.result
      if (!db.objectStoreNames.contains(LRU_STORE)) {
        const store = db.createObjectStore(LRU_STORE, { keyPath: "url" })
        store.createIndex("lastAccess", "lastAccess", { unique: false })
      }
    }
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

async function touchLru(url, cacheName, sizeBytes) {
  try {
    const db = await openLruDb()
    const tx = db.transaction(LRU_STORE, "readwrite")
    tx.objectStore(LRU_STORE).put({
      url,
      cacheName,
      sizeBytes: sizeBytes || 0,
      lastAccess: Date.now(),
    })
    await new Promise((res, rej) => {
      tx.oncomplete = res
      tx.onerror = rej
    })
    db.close()
  } catch {
    // Abaikan error metadata agar tidak mengganggu respon utama
  }
}

async function enforceCacheLimit() {
  try {
    const db = await openLruDb()
    const tx = db.transaction(LRU_STORE, "readonly")
    const entries = await new Promise((resolve, reject) => {
      const req = tx.objectStore(LRU_STORE).getAll()
      req.onsuccess = () => resolve(req.result || [])
      req.onerror = () => reject(req.error)
    })
    db.close()

    let total = entries.reduce((sum, e) => sum + (e.sizeBytes || 0), 0)
    if (total <= MAX_CACHE_BYTES) return

    // Urutkan dari yang paling lama tidak diakses (LRU)
    entries.sort((a, b) => (a.lastAccess || 0) - (b.lastAccess || 0))

    const toDelete = []
    for (const entry of entries) {
      if (total <= MAX_CACHE_BYTES * 0.85) break
      if (entry.cacheName === SHELL_CACHE) continue // Jangan hapus app shell inti
      toDelete.push(entry)
      total -= entry.sizeBytes || 0
    }

    if (toDelete.length === 0) return

    const delDb = await openLruDb()
    const delTx = delDb.transaction(LRU_STORE, "readwrite")
    const store = delTx.objectStore(LRU_STORE)

    for (const item of toDelete) {
      const cache = await caches.open(item.cacheName)
      await cache.delete(item.url)
      store.delete(item.url)
    }

    await new Promise((res) => {
      delTx.oncomplete = res
      delTx.onerror = res
    })
    delDb.close()
  } catch {
    // Abaikan jika IndexedDB belum siap
  }
}

async function estimateSize(response) {
  const headerLen = response.headers.get("content-length")
  if (headerLen) return Number(headerLen) || 0
  try {
    const buf = await response.clone().arrayBuffer()
    return buf.byteLength
  } catch {
    return 0
  }
}

async function putInCache(cacheName, request, response) {
  if (!response || (!response.ok && response.type !== "opaque")) return
  const cache = await caches.open(cacheName)
  await cache.put(request, response.clone())
  const size = await estimateSize(response)
  const key = typeof request === "string" ? request : request.url
  await touchLru(key, cacheName, size)
  // Jalankan eviction secara asynchronous agar respon tidak tertunda
  enforceCacheLimit().catch(() => {})
}

function fetchWithTimeout(request, timeoutMs = NETWORK_TIMEOUT_MS) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  return fetch(request, { signal: controller.signal }).finally(() => clearTimeout(timer))
}

// --- Install: Precache App Shell ---
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then(async (cache) => {
      // Cache satu per satu agar kegagalan satu route tidak menggagalkan seluruh install
      await Promise.allSettled(
        PRECACHE_URLS.map(async (url) => {
          try {
            const res = await fetch(url, { cache: "reload" })
            if (res.ok) await cache.put(url, res)
          } catch {
            // Skip jika sedang offline saat install
          }
        })
      )
    })
  )
  self.skipWaiting()
})

// --- Activate: Bersihkan cache versi lama ---
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => !ALL_CACHES.includes(k)).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  )
})

// --- Fetch: Routing strategi caching ---
self.addEventListener("fetch", (event) => {
  const { request } = event
  const url = new URL(request.url)

  // Hanya tangani HTTP/HTTPS dan abaikan request non-GET (POST/PUT ditangani outbox client)
  if (!url.protocol.startsWith("http") || request.method !== "GET") return

  // 1. Network Only untuk /api/ping & /api/auth/*
  if (url.pathname === "/api/ping" || url.pathname.startsWith("/api/auth/")) {
    event.respondWith(fetch(request))
    return
  }

  // 2. API Data (/api/*): Network First dengan timeout 3 detik -> fallback Cache
  //    Endpoint personal (peringkat & poin) TIDAK boleh di-cache: isinya bergantung
  //    pada sesi user dan bisa basi (mis. peserta baru belum ikut tampil).
  if (url.pathname.startsWith("/api/")) {
    const isPersonalized = url.pathname === "/api/leaderboard" || url.pathname === "/api/points"
    event.respondWith(
      fetchWithTimeout(request, NETWORK_TIMEOUT_MS)
        .then(async (res) => {
          if (res.ok && !isPersonalized) await putInCache(API_CACHE, request, res)
          return res
        })
        .catch(async () => {
          if (!isPersonalized) {
            const cached = await caches.match(request)
            if (cached) {
              touchLru(request.url, API_CACHE, 0).catch(() => {})
              return cached
            }
          }
          return new Response(
            JSON.stringify({ error: "Offline", offline: true, entries: [] }),
            { status: 503, headers: { "Content-Type": "application/json" } }
          )
        })
    )
    return
  }

  // 3. Video / Audio / PDF: Cache on Demand (hanya layani dari cache jika sudah diunduh,
  //    atau fetch dari jaringan tanpa auto-cache agar kuota tidak bocor)
  const isHeavyMedia = /\.(mp4|webm|mp3|ogg|wav|m4a|pdf)(\?|$)/i.test(url.pathname)
  if (isHeavyMedia) {
    event.respondWith(
      caches.open(MEDIA_CACHE).then(async (cache) => {
        const cached = await cache.match(request)
        if (cached) {
          touchLru(request.url, MEDIA_CACHE, 0).catch(() => {})
          return cached
        }
        return fetch(request)
      })
    )
    return
  }

  // 4. Font & Asset Statis (_next/static, /assets, Google Fonts): Cache First (Long TTL)
  const isStaticAsset =
    url.pathname.startsWith("/_next/static/") ||
    url.pathname.startsWith("/assets/") ||
    url.hostname === "fonts.googleapis.com" ||
    url.hostname === "fonts.gstatic.com" ||
    /\.(woff2?|ttf|otf|css|js)(\?|$)/i.test(url.pathname)

  if (isStaticAsset) {
    event.respondWith(
      caches.match(request).then(async (cached) => {
        if (cached) {
          touchLru(request.url, STATIC_CACHE, 0).catch(() => {})
          return cached
        }
        const res = await fetch(request)
        if (res.ok || res.type === "opaque") {
          await putInCache(STATIC_CACHE, request, res)
        }
        return res
      })
    )
    return
  }

  // 5. Gambar: Cache First (hemat kuota, cache lama tetap valid)
  const isImage = /\.(png|jpe?g|webp|gif|svg|ico)(\?|$)/i.test(url.pathname)
  if (isImage) {
    event.respondWith(
      caches.match(request).then(async (cached) => {
        if (cached) {
          touchLru(request.url, CONTENT_CACHE, 0).catch(() => {})
          return cached
        }
        try {
          const res = await fetch(request)
          if (res.ok || res.type === "opaque") {
            await putInCache(CONTENT_CACHE, request, res)
          }
          return res
        } catch {
          return new Response("", { status: 404 })
        }
      })
    )
    return
  }

  // 6. Navigasi Halaman HTML: Network First (timeout 3s) -> Cache -> /offline.html
  if (request.mode === "navigate" || (request.headers.get("accept") || "").includes("text/html")) {
    event.respondWith(
      fetchWithTimeout(request, NETWORK_TIMEOUT_MS)
        .then(async (res) => {
          if (res.ok) await putInCache(CONTENT_CACHE, request, res)
          return res
        })
        .catch(async () => {
          const cached = (await caches.match(request)) || (await caches.match(url.pathname))
          if (cached) {
            touchLru(request.url, CONTENT_CACHE, 0).catch(() => {})
            return cached
          }
          const offlinePage = await caches.match("/offline.html")
          return offlinePage || new Response("Offline", { status: 503 })
        })
    )
    return
  }

  // 7. Fallback umum: Network First 3s -> Cache
  event.respondWith(
    fetchWithTimeout(request, NETWORK_TIMEOUT_MS)
      .then(async (res) => {
        if (res.ok) await putInCache(CONTENT_CACHE, request, res)
        return res
      })
      .catch(async () => {
        const cached = await caches.match(request)
        return cached || new Response("Offline", { status: 503 })
      })
  )
})

// --- Background Sync API: Trigger flush outbox saat koneksi kembali ---
self.addEventListener("sync", (event) => {
  if (event.tag === "triks-sync-outbox") {
    event.waitUntil(
      self.clients.matchAll({ includeUncontrolled: true, type: "window" }).then((clients) => {
        for (const client of clients) {
          client.postMessage({ type: "TRIKS_FLUSH_OUTBOX" })
        }
      })
    )
  }
})

// --- Pesan dari Client ---
self.addEventListener("message", (event) => {
  if (!event.data) return
  if (event.data.type === "SKIP_WAITING") {
    self.skipWaiting()
  }
})
