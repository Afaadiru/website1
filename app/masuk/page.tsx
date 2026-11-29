"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useNetworkStatus } from "@/hooks/useNetworkStatus"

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
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  const isOffline = !isOnline || (typeof navigator !== "undefined" && !navigator.onLine)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const err = params.get("error")
    if (err) {
      setErrorMsg("Gagal login, periksa koneksi internet Anda atau konfigurasi Google OAuth.")
    }
  }, [])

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
      <Link href="/" className="hub-brand">
        <span className="hub-mark">t</span>triks
      </Link>
      <section>
        <span className="hub-eyebrow">AKUN TRIKS</span>
        <h1>Masuk ke ruang belajar</h1>
        <p>
          {!isOffline
            ? "Gunakan nama pengguna dan kata sandi yang sudah terdaftar."
            : "Kamu sedang offline. Login baru membutuhkan internet, namun sesi lama dan belajar offline tetap berjalan."}
        </p>

        {errorMsg && (
          <div
            role="alert"
            className="mb-3 rounded-lg border border-rose-500/50 bg-rose-950/60 px-3 py-2 text-xs text-rose-200"
          >
            {errorMsg}
          </div>
        )}

        <form action="/api/auth/login" method="post">
          <label>
            Nama pengguna
            <input name="username" autoComplete="username" required disabled={isOffline} />
          </label>
          <label>
            Kata sandi
            <input name="password" type="password" autoComplete="current-password" required disabled={isOffline} />
          </label>
          <button
            className="hub-button"
            disabled={isOffline}
            title={isOffline ? "Butuh internet untuk fitur ini" : undefined}
          >
            Masuk
          </button>
        </form>

        <div className="my-4 flex items-center gap-3 text-xs text-slate-400">
          <span className="h-px flex-1 bg-slate-700" />
          <span>atau</span>
          <span className="h-px flex-1 bg-slate-700" />
        </div>

        <button
          type="button"
          onClick={() => void handleGoogleLogin()}
          disabled={isOffline || googleLoading}
          title={isOffline ? "Login Google membutuhkan koneksi internet" : "Masuk dengan akun Google"}
          className="inline-flex w-full items-center justify-center gap-2.5 rounded-lg border border-slate-600 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <GoogleIcon />
          <span>{googleLoading ? "Menghubungkan ke Google..." : "Login dengan Google"}</span>
        </button>

        {isOffline && (
          <p className="mt-1.5 text-center text-xs text-amber-300">
            Login Google membutuhkan koneksi internet
          </p>
        )}

        <p className="mt-4">
          Belum punya akun?{" "}
          <Link href="/daftar" title={isOffline ? "Butuh internet untuk fitur ini" : undefined}>
            Daftar
          </Link>{" "}
          · <Link href="/materi">Lanjut belajar offline</Link>
        </p>
      </section>
    </main>
  )
}
