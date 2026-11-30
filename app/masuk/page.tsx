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

const inputClass =
  "mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/25 disabled:cursor-not-allowed disabled:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-400 dark:focus:ring-blue-400/25 dark:disabled:bg-slate-800"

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
    <main className="relative flex min-h-screen items-center justify-center bg-slate-100 px-4 py-12 sm:px-6 dark:bg-slate-950">
      <div className="absolute right-4 top-4 z-10">
        <ThemeToggle />
      </div>

      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-900/5 sm:p-10 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/40">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100"
        >
          <span className="inline-block h-5 w-5 rounded-sm bg-blue-700 dark:bg-blue-500" aria-hidden="true" />
          triks
        </Link>

        <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-700 dark:text-blue-400">
          Akun Triks
        </p>
        <h1 className="mt-2 text-3xl font-medium tracking-tight text-slate-900 dark:text-slate-50">
          Masuk ke ruang belajar
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {!isOffline
            ? "Gunakan nama pengguna dan kata sandi yang sudah terdaftar."
            : "Kamu sedang offline. Login baru membutuhkan internet, namun sesi lama dan belajar offline tetap berjalan."}
        </p>

        {errorMsg && (
          <div
            role="alert"
            className="mt-5 rounded-lg border border-rose-300 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/50 dark:text-rose-300"
          >
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Nama pengguna
            <input
              name="username"
              autoComplete="username"
              required
              minLength={3}
              disabled={isOffline || loading}
              className={inputClass}
            />
          </label>

          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Kata sandi
            <input
              name="password"
              type="password"
              autoComplete="current-password"
              required
              disabled={isOffline || loading}
              className={inputClass}
            />
          </label>

          <button
            type="submit"
            disabled={isOffline || loading}
            title={isOffline ? "Butuh internet untuk fitur ini" : undefined}
            className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/40 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-blue-600 dark:hover:bg-blue-500 dark:focus-visible:ring-offset-slate-900"
          >
            {loading ? "Memeriksa akun…" : "Masuk"}
          </button>
        </form>

        <div className="my-5 flex items-center gap-3 text-xs text-slate-400 dark:text-slate-500">
          <span className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
          <span>atau</span>
          <span className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
        </div>

        <button
          type="button"
          onClick={() => void handleGoogleLogin()}
          disabled={isOffline || googleLoading}
          title={isOffline ? "Login Google membutuhkan koneksi internet" : "Masuk dengan akun Google"}
          className="inline-flex w-full items-center justify-center gap-2.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-800"
        >
          <GoogleIcon />
          <span>{googleLoading ? "Menghubungkan ke Google..." : "Login dengan Google"}</span>
        </button>

        {isOffline && (
          <p className="mt-2 text-center text-xs text-amber-600 dark:text-amber-400">
            Login Google membutuhkan koneksi internet
          </p>
        )}

        <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
          Belum punya akun?{" "}
          <Link
            href="/daftar"
            title={isOffline ? "Butuh internet untuk fitur ini" : undefined}
            className="font-medium text-blue-700 hover:underline dark:text-blue-400"
          >
            Daftar
          </Link>
          <span className="mx-1.5 text-slate-400 dark:text-slate-600">·</span>
          <Link href="/materi" className="text-slate-600 hover:underline dark:text-slate-400">
            Lanjut belajar offline
          </Link>
        </p>
      </section>
    </main>
  )
}
