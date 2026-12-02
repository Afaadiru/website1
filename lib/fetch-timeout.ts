/**
 * Signal timeout yang aman untuk browser/WebView lama.
 * `AbortSignal.timeout` tidak tersedia di sebagian Android lama; fallback ke
 * AbortController agar pemanggilan fetch tidak melempar error saat offline.
 */
export function timeoutSignal(ms: number): AbortSignal {
  if (typeof AbortSignal !== "undefined" && typeof AbortSignal.timeout === "function") {
    return AbortSignal.timeout(ms)
  }
  const controller = new AbortController()
  setTimeout(() => controller.abort(), ms)
  return controller.signal
}
