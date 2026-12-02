"use client"

import Link from "next/link"
import { useNetworkStatus } from "@/hooks/useNetworkStatus"
import { ThemeToggle } from "@/components/ThemeToggle"

export default function Page() {
  const { isOnline } = useNetworkStatus()

  return (
    <main className="auth-page">
      <div className="auth-theme">
        <ThemeToggle />
      </div>
      <section className="auth-card">
        <Link href="/" className="hub-brand" aria-label="Triks, beranda">
          <span className="mark" data-mark="triks" aria-hidden="true" />
          Triks
        </Link>
        <span className="hub-eyebrow">Akun Triks</span>
        <h1>Buat akun belajar</h1>
        <p>
          {isOnline
            ? "Pendaftaran akun tersedia setelah basis data diatur untuk deployment."
            : "Registrasi akun baru membutuhkan koneksi internet. Kamu tetap bisa belajar materi dan kuis secara offline."}
        </p>
        <form action="/api/auth/register" method="post">
          <label>
            Nama pengguna
            <input name="username" autoComplete="username" required minLength={3} disabled={!isOnline} />
          </label>
          <label>
            Kata sandi
            <input name="password" type="password" autoComplete="new-password" required minLength={8} disabled={!isOnline} />
          </label>
          <button
            className="hub-button"
            disabled={!isOnline}
            title={!isOnline ? "Butuh internet untuk fitur ini" : undefined}
          >
            Buat akun
          </button>
        </form>
        <p className="auth-alt">
          Sudah punya akun?{" "}
          <Link href="/masuk" title={!isOnline ? "Butuh internet untuk fitur ini" : undefined}>
            Masuk
          </Link>{" "}
          · <Link href="/materi">Lanjut belajar offline</Link>
        </p>
      </section>
    </main>
  )
}
