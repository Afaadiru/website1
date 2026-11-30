/** Tombol "Mulai belajar" hanya tampil di beranda ("/"). */
export function isHomePath(pathname: string | null | undefined): boolean {
  if (!pathname) return false
  const clean = pathname.split("?")[0].replace(/\/+$/, "") || "/"
  return clean === "/"
}
