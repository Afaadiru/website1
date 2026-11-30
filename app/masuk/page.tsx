"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useNetworkStatus } from "@/hooks/useNetworkStatus"
import { ThemeToggle } from "@/components/ThemeToggle"
import {
  AnimatedForm,
  type AnimatedField,
} from "@/components/ui/modern-animated-sign-in"

const loginFields: AnimatedField[] = [
  {
    name: "username",
    label: "Nama pengguna",
    type: "text",
    required: true,
    autoComplete: "username",
    minLength: 3,
    placeholder: "Nama pengguna",
  },
  {
    name: "password",
    label: "Kata sandi",
    type: "password",
    required: true,
    autoComplete: "current-password",
    minLength: 8,
    placeholder: "Kata sandi",
  },
]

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

      <section className="auth-card">
        <Link href="/" className="hub-brand" aria-label="Triks, beranda">
          <span className="mark" data-mark="triks" aria-hidden="true" />
          Triks
        </Link>

        <span className="hub-eyebrow">Akun Triks</span>
        <AnimatedForm
          header="Masuk ke ruang belajar"
          subHeader={
            !isOffline
              ? "Gunakan nama pengguna dan kata sandi yang sudah terdaftar."
              : "Kamu sedang offline. Login baru membutuhkan internet, namun sesi lama dan belajar offline tetap berjalan."
          }
          fields={loginFields}
          submitButton={loading ? "Memeriksa akun…" : "Masuk"}
          errorField={errorMsg ?? undefined}
          onSubmit={handleSubmit}
          googleLogin="Login dengan Google"
          googleLoading={googleLoading}
          onGoogleLogin={() => void handleGoogleLogin()}
          disabled={isOffline || loading}
        />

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
