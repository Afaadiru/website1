"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useNetworkStatus } from "@/hooks/useNetworkStatus"
import { ThemeToggle } from "@/components/ThemeToggle"

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  )
}

export default function Page() {
  const { isOnline } = useNetworkStatus()
  const [googleLoading, setGoogleLoading] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  const isOffline = !isOnline || (typeof navigator !== "undefined" && !navigator.onLine)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.get("error")) {
      setErrorMsg("Gagal login dengan Google. Periksa koneksi atau konfigurasi OAuth.")
    }
  }, [])

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isOffline || loading) return

    setErrorMsg(null)
    setLoading(true)
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        body: new FormData(event.currentTarget),
      })
      const data = (await res.json().catch(() => ({}))) as { error?: string }

      if (!res.ok) {
        // 401 / 503: tampilkan pesan dari server, tetap di halaman login.
        setErrorMsg(data.error ?? "Nama pengguna atau kata sandi salah.")
        setLoading(false)
        return
      }

      // Cookie sesi sudah terpasang oleh server; muat ulang ke ruang belajar.
      window.location.assign("/materi")
    } catch {
      setErrorMsg("Tidak dapat terhubung ke server. Periksa koneksi internet Anda.")
      setLoading(false)
    }
  }

  const handleGoogleLogin = async () => {
    if (isOffline || googleLoading) {
      setErrorMsg("Login Google membutuhkan koneksi internet.")
      return
    }

    setErrorMsg(null)
    setGoogleLoading(true)
    try {
      const { signIn } = await import("next-auth/react")
      const res = await signIn("google", { callbackUrl: "/materi", redirect: true })
      if (res?.error) {
        setErrorMsg("Gagal login, periksa koneksi internet Anda.")
        setGoogleLoading(false)
      }
    } catch {
      setErrorMsg("Gagal login, periksa koneksi internet Anda.")
      setGoogleLoading(false)
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-theme">
        <ThemeToggle />
      </div>

      <section>
        <Link href="/" className="hub-brand" aria-label="Triks, beranda">
          <span className="mark" data-mark="triks" aria-hidden="true" />
          Triks
        </Link>

        <span className="hub-eyebrow">Akun Triks</span>
        <h1>Masuk ke ruang belajar</h1>
        <p>
          {!isOffline
            ? "Gunakan nama pengguna dan kata sandi yang sudah terdaftar."
            : "Kamu sedang offline. Login baru membutuhkan internet, namun sesi lama dan belajar offline tetap berjalan."}
        </p>

        {errorMsg && (
          <div role="alert" className="auth-error">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <label>
            Nama pengguna
            <input
              name="username"
              autoComplete="username"
              required
              minLength={3}
              disabled={isOffline || loading}
            />
          </label>

          <label>
            Kata sandi
            <input
              name="password"
              type="password"
              autoComplete="current-password"
              required
              disabled={isOffline || loading}
            />
          </label>

          <button
            type="submit"
            className="hub-button"
            disabled={isOffline || loading}
            title={isOffline ? "Butuh internet untuk fitur ini" : undefined}
          >
            {loading ? "Memeriksa akun…" : "Masuk"}
          </button>
        </form>

        <div className="auth-divider">
          <span />
          <span>atau</span>
          <span />
        </div>

        <button
          type="button"
          onClick={() => void handleGoogleLogin()}
          disabled={isOffline || googleLoading}
          title={isOffline ? "Login Google membutuhkan koneksi internet" : "Masuk dengan akun Google"}
          className="auth-google"
        >
          <GoogleIcon />
          <span>{googleLoading ? "Menghubungkan ke Google..." : "Login dengan Google"}</span>
        </button>

        {isOffline && (
          <p className="auth-note">Login Google membutuhkan koneksi internet</p>
        )}

        <p className="auth-alt">
          Belum punya akun?{" "}
          <Link href="/daftar" title={isOffline ? "Butuh internet untuk fitur ini" : undefined}>
            Daftar
          </Link>
          <span>·</span>
          <Link href="/materi">Lanjut belajar offline</Link>
        </p>
      </section>
    </main>
  )
}
