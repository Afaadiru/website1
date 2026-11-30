/**
 * Satu sumber rahasia sesi.
 *
 * Proyek ini historically memakai dua nama env: `AUTH_SECRET` (login nama-sandi)
 * dan `NEXTAUTH_SECRET` (NextAuth/Google). Cukup salah satu diisi; jangan sampai
 * login gagal hanya karena yang diisi hanya `NEXTAUTH_SECRET`.
 */
export function getAuthSecret(): string {
  return process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET || ""
}

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL)
}
