"use client"

import Link from "next/link"
import { useNetworkStatus } from "@/hooks/useNetworkStatus"

export default function Page() {
  const { isOnline } = useNetworkStatus()

  return (
    <main className="auth-page">
      <Link href="/" className="hub-brand">
        <span className="hub-mark">t</span>triks
      </Link>
      <section>
        <span className="hub-eyebrow">AKUN TRIKS</span>
        <h1>Masuk ke ruang belajar</h1>
        <p>
          {isOnline
            ? "Gunakan nama pengguna dan kata sandi yang sudah terdaftar."
            : "Kamu sedang offline. Login baru membutuhkan internet, namun sesi lama dan belajar offline tetap berjalan."}
        </p>
        <form action="/api/auth/login" method="post">
          <label>
            Nama pengguna
            <input name="username" autoComplete="username" required disabled={!isOnline} />
          </label>
          <label>
            Kata sandi
            <input name="password" type="password" autoComplete="current-password" required disabled={!isOnline} />
          </label>
          <button
            className="hub-button"
            disabled={!isOnline}
            title={!isOnline ? "Butuh internet untuk fitur ini" : undefined}
          >
            Masuk
          </button>
        </form>
        <p>
          Belum punya akun?{" "}
          <Link href="/daftar" title={!isOnline ? "Butuh internet untuk fitur ini" : undefined}>
            Daftar
          </Link>{" "}
          · <Link href="/materi">Lanjut belajar offline</Link>
        </p>
      </section>
    </main>
  )
}
