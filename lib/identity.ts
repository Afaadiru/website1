/**
 * Identitas lokal untuk sesi tryout dan outbox.
 * Nilai ini bukan kredensial: hanya nama pemilik yang sudah dikonfirmasi server,
 * dipakai agar sesi/antrean tetap terpisah per akun dan tetap dapat ditemukan
 * setelah reload offline. Dihapus saat pengguna keluar secara eksplisit.
 */
const OWNER_KEY = "triks_owner_identity"

export function readCachedOwner(): string | null {
  if (typeof window === "undefined") return null
  try {
    const value = window.localStorage.getItem(OWNER_KEY)
    if (!value) return null
    const parsed = JSON.parse(value) as { username?: unknown; savedAt?: unknown }
    if (!parsed || typeof parsed.username !== "string") return null
    if (typeof parsed.savedAt !== "number") return null
    return parsed.username
  } catch {
    return null
  }
}

export function writeCachedOwner(username: string) {
  if (typeof window === "undefined" || !username) return
  try {
    window.localStorage.setItem(OWNER_KEY, JSON.stringify({ username, savedAt: Date.now() }))
  } catch {
    // LocalStorage bisa penuh/diblokir; sesi tetap memakai identitas sesi saat ini.
  }
}

export function clearCachedOwner() {
  if (typeof window === "undefined") return
  try {
    window.localStorage.removeItem(OWNER_KEY)
  } catch {
    // abaikan
  }
}
