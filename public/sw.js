/**
 * Triks service worker.
 * Versi cache diisi otomatis dari .next/BUILD_ID oleh scripts/stamp-sw.mjs.
 *
 * Prinsip:
 * - Shell offline generik per fitur dirender dari data bundle; URL detail tetap.
 * - Install atomik: semua shell + aset wajib harus tersimpan, jika tidak SW
 *   baru gagal dan SW lama tetap dipakai.
 * - Cache versi lama tidak dihapus otomatis; tab lama dan sesi tryout masih
 *   membutuhkannya. Cache media tidak pernah dihapus.
 * - Navigasi network-first dengan batas 12 detik; online lambat tidak disebut offline.
 */

const VERSION = "0XzRC0A0NDyvEMLHiQkMS"
const SHELL_CACHE = `triks-shell-${VERSION}`
const ASSET_CACHE = `triks-assets-${VERSION}`
const CONTENT_CACHE = `triks-content-${VERSION}`

const LIST_URLS = ["/", "/materi", "/diktat", "/bank-soal", "/tryout", "/ranking"]
const STATIC_PRECACHE = [
  "/offline.html",
  "/slow.html",
  "/manifest.json",
  "/brand/triks-mark.svg",
  "/icons/icon.svg",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/icon-maskable-512.png",
]

/**
 * Shell detail per fitur. Ditambah per tahap implementasi; semua entri di sini
 * wajib berhasil di-precache agar install dianggap siap.
 * Bentuk: { key, url, test(pathname) }
 */
const SHELLS = [
  {
    key: "bank-soal",
    url: "/bank-soal/mtk/eksponen-dan-logaritma",
    test: (pathname) => /^\/bank-soal\/[^/]+\/[^/]+\/?$/.test(pathname),
  },
  {
    key: "diktat",
    url: "/diktat/mtk/eksponen-dan-logaritma",
    test: (pathname) => /^\/diktat\/[^/]+\/[^/]+\/?$/.test(pathname),
  },
  {
    key: "materi",
    url: "/materi/mtk/eksponen-dan-logaritma",
    test: (pathname) => /^\/materi\/[^/]+\/[^/]+\/?$/.test(pathname),
  },
  {
    key: "tryout-work",
    url: "/tryout/mtk/eksponen-dan-logaritma/kerja",
    test: (pathname) => /^\/tryout\/[^/]+\/[^/]+\/kerja\/?$/.test(pathname),
  },
  {
    key: "tryout-prep",
    url: "/tryout/mtk/eksponen-dan-logaritma",
    test: (pathname) => /^\/tryout\/[^/]+\/[^/]+\/?$/.test(pathname),
  },
]

const EXPLICIT_ASSETS = [
  "/assets/system.css",
  "/assets/ui/cards.css",
  "/assets/motion/motion.css",
  "/assets/backgrounds/backgrounds.css",
  "/assets/layout/layout.css",
  "/assets/icons/icon.css",
]

const NETWORK_TIMEOUT_MS = 12000
const INSTALL_TIMEOUT_MS = 15000

function timeoutSignal(ms) {
  try {
    return AbortSignal.timeout(ms)
  } catch {
    const controller = new AbortController()
    setTimeout(() => controller.abort(), ms)
    return controller.signal
  }
}

function fetchWithTimeout(request, ms = NETWORK_TIMEOUT_MS) {
  return fetch(request, { signal: timeoutSignal(ms) })
}

function absolute(raw, base) {
  try {
    return new URL(raw, base || self.location.origin).href
  } catch {
    return null
  }
}

function isSameOrigin(url) {
  return url.startsWith(self.location.origin + "/")
}

function extractHtmlAssets(html, baseUrl) {
  const out = new Set()
  const attr = /(?:src|href)="([^"]+)"/g
  let match
  while ((match = attr.exec(html))) {
    const url = absolute(match[1], baseUrl)
    if (!url) continue
    if (
      isSameOrigin(url) &&
      (url.startsWith(self.location.origin + "/_next/") ||
        url.startsWith(self.location.origin + "/assets/") ||
        url.startsWith(self.location.origin + "/brand/") ||
        url.startsWith(self.location.origin + "/icons/"))
    ) {
      out.add(url)
    } else if (
      url.startsWith("https://fonts.googleapis.com/") ||
      url.startsWith("https://fonts.gstatic.com/")
    ) {
      out.add(url)
    }
  }
  return out
}

function extractCssDeps(css, baseUrl) {
  const out = new Set()
  const urlRe = /url\(\s*(['"]?)([^'")]+)\1\s*\)/g
  let match
  while ((match = urlRe.exec(css))) {
    const raw = match[2]
    // Lewati data URI, filter SVG (url(#id)), dan placeholder dokumentasi CSS.
    if (raw.startsWith("data:") || raw.startsWith("#") || raw.includes("...")) continue
    const url = absolute(raw, baseUrl)
    if (url) out.add(url)
  }
  const importRe = /@import\s+(?:url\(\s*)?(['"]?)([^'")\s;]+)\1/g
  while ((match = importRe.exec(css))) {
    const url = absolute(match[2], baseUrl)
    if (url) out.add(url)
  }
  return out
}

function shouldSkipAsset(url) {
  try {
    const pathname = new URL(url).pathname
    let decoded = pathname
    try {
      decoded = decodeURIComponent(pathname)
    } catch {}
    if (decoded.includes("#") || decoded.includes("...") || pathname.includes("%23")) return true
    // Browser modern memakai woff2. Salinan woff/ttf hanya membengkakkan cache.
    return /\.(woff|ttf|map)$/i.test(pathname)
  } catch {
    return true
  }
}

async function cacheAsset(url, visited, requiredSet) {
  if (!url || visited.has(url)) return
  visited.add(url)
  if (shouldSkipAsset(url)) return
  const required = requiredSet.has(url)
  let response
  try {
    response = await fetch(url, {
      cache: "reload",
      signal: timeoutSignal(required ? INSTALL_TIMEOUT_MS : 5000),
    })
  } catch {
    if (required) throw new Error(`Aset wajib gagal: ${url}`)
    return
  }
  if (!response || (!response.ok && response.type !== "opaque")) {
    if (required) throw new Error(`Aset wajib gagal: ${url} (HTTP ${response && response.status})`)
    return
  }
  const cache = await caches.open(ASSET_CACHE)
  await cache.put(url, response.clone())
  const contentType = response.headers.get("content-type") || ""
  if (contentType.includes("text/css")) {
    const css = await response.clone().text()
    for (const dep of extractCssDeps(css, url)) {
      if (isSameOrigin(dep) && !shouldSkipAsset(dep)) requiredSet.add(dep)
      await cacheAsset(dep, visited, requiredSet)
    }
  }
}

async function precacheAll() {
  const shellCache = await caches.open(SHELL_CACHE)
  const htmlAssets = new Set()
  const requiredAssets = new Set()

  const requiredUrls = [...LIST_URLS, ...STATIC_PRECACHE, ...SHELLS.map((shell) => shell.url)]
  for (const url of requiredUrls) {
    let response
    try {
      response = await fetch(url, { cache: "reload", signal: timeoutSignal(INSTALL_TIMEOUT_MS) })
    } catch (error) {
      throw new Error(`Precache wajib gagal: ${url}`)
    }
    if (!response.ok) throw new Error(`Precache wajib gagal: ${url} (HTTP ${response.status})`)
    await shellCache.put(url, response.clone())
    if ((response.headers.get("content-type") || "").includes("text/html")) {
      const html = await response.clone().text()
      for (const asset of extractHtmlAssets(html, absolute(url))) {
        htmlAssets.add(asset)
        if (isSameOrigin(asset)) requiredAssets.add(asset)
      }
    }
  }

  for (const asset of EXPLICIT_ASSETS) {
    const url = absolute(asset)
    if (url) {
      htmlAssets.add(url)
      requiredAssets.add(url)
    }
  }

  const visited = new Set()
  for (const asset of htmlAssets) {
    await cacheAsset(asset, visited, requiredAssets)
  }
}

async function clearPartialInstall() {
  try {
    await caches.delete(SHELL_CACHE)
    await caches.delete(ASSET_CACHE)
  } catch {
    // abaikan
  }
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      try {
        await precacheAll()
      } catch (error) {
        await clearPartialInstall()
        throw error
      }
      await self.skipWaiting()
    })()
  )
})

self.addEventListener("activate", (event) => {
  // Cache versi lama, cache media, dan IndexedDB/localStorage tidak disentuh.
  event.waitUntil(self.clients.claim())
})

async function matchCurrent(request, pathnameOnly = false) {
  const content = await caches.open(CONTENT_CACHE)
  const fromContent = pathnameOnly
    ? await content.match(new URL(request.url).pathname)
    : await content.match(request)
  if (fromContent) return fromContent
  const shell = await caches.open(SHELL_CACHE)
  return pathnameOnly ? shell.match(new URL(request.url).pathname) : shell.match(request)
}

async function matchAny(request, pathnameOnly = false) {
  const direct = pathnameOnly ? await caches.match(new URL(request.url).pathname) : await caches.match(request)
  return direct || null
}

function shellFor(pathname) {
  for (const shell of SHELLS) {
    if (shell.test(pathname)) return shell.url
  }
  return null
}

async function serveShell(url) {
  const current = await caches.open(SHELL_CACHE)
  const response = (await current.match(url)) || (await caches.match(url))
  if (!response) return null
  const headers = new Headers(response.headers)
  headers.set("X-Triks-Offline-Shell", "1")
  return new Response(response.body, { status: 200, headers })
}

async function serveNavigation(event) {
  const request = event.request
  const url = new URL(request.url)
  try {
    const response = await fetchWithTimeout(request)
    if (response && response.ok) {
      const cache = await caches.open(CONTENT_CACHE)
      await cache.put(request, response.clone())
    }
    return response
  } catch {
    const currentExact = await matchCurrent(request)
    if (currentExact) return currentExact
    const anyExact = await matchAny(request)
    if (anyExact) return anyExact
    const currentPath = await matchCurrent(request, true)
    if (currentPath) return currentPath
    const anyPath = await matchAny(request, true)
    if (anyPath) return anyPath
    const shellUrl = shellFor(url.pathname)
    if (shellUrl) {
      const shell = await serveShell(shellUrl)
      if (shell) return shell
    }
    const online = Boolean(self.navigator && self.navigator.onLine)
    const fallbackUrl = online ? "/slow.html" : "/offline.html"
    const fallback = (await caches.match(fallbackUrl)) || (await caches.match(fallbackUrl, { ignoreSearch: true }))
    return fallback || new Response(online ? "Koneksi lambat." : "Offline.", { status: 503 })
  }
}

self.addEventListener("fetch", (event) => {
  const { request } = event
  const url = new URL(request.url)
  if (url.protocol !== "http:" && url.protocol !== "https:") return
  if (request.method !== "GET") return

  if (url.pathname === "/api/ping" || url.pathname.startsWith("/api/auth/")) {
    event.respondWith(fetch(request))
    return
  }

  if (url.pathname.startsWith("/api/")) {
    event.respondWith(
      fetchWithTimeout(request)
        .then((response) => response)
        .catch(
          () =>
            new Response(JSON.stringify({ error: "Offline", offline: true, entries: [] }), {
              status: 503,
              headers: { "Content-Type": "application/json" },
            })
        )
    )
    return
  }

  const isMedia = /\.(mp4|webm|mp3|ogg|wav|m4a|pdf)(\?|$)/i.test(url.pathname)
  if (isMedia) {
    event.respondWith(
      (async () => {
        // Cache media v1 maupun v3 lama tetap dilayani dan tidak pernah dihapus.
        const cached = await caches.match(request)
        if (cached) return cached
        return fetch(request)
      })()
    )
    return
  }

  const isStatic =
    url.pathname.startsWith("/_next/static/") ||
    url.pathname.startsWith("/assets/") ||
    url.hostname === "fonts.googleapis.com" ||
    url.hostname === "fonts.gstatic.com" ||
    /\.(woff2?|ttf|otf|css|js)(\?|$)/i.test(url.pathname)

  if (isStatic) {
    event.respondWith(
      (async () => {
        const current = await caches.open(ASSET_CACHE)
        const fromCurrent = await current.match(request)
        if (fromCurrent) return fromCurrent
        const fromAny = await caches.match(request)
        if (fromAny) return fromAny
        const response = await fetch(request)
        if (response.ok || response.type === "opaque") {
          await current.put(request, response.clone())
        }
        return response
      })()
    )
    return
  }

  if (request.mode === "navigate" || (request.headers.get("accept") || "").includes("text/html")) {
    event.respondWith(serveNavigation(event))
    return
  }

  event.respondWith(
    fetchWithTimeout(request).catch(async () => {
      const current = await matchCurrent(request)
      if (current) return current
      const any = await matchAny(request)
      return any || new Response("Offline", { status: 503 })
    })
  )
})

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting()
  }
})

// Daftarkan Background Sync agar outbox sempat dikirim saat koneksi kembali.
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
