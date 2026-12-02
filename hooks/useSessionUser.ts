"use client"

import { useEffect, useState } from "react"
import { useSession } from "next-auth/react"

export type SessionUser = {
  name: string
  username?: string
  email?: string | null
  image?: string | null
}

export type SessionUserStatus = "loading" | "authenticated" | "unauthenticated"

type PasswordIdentity = { username: string }

/**
 * Satu sumber identitas untuk UI, menggabungkan dua jalur login:
 * 1. NextAuth (Google) lewat `useSession()`.
 * 2. Cookie `triks_session` (nama pengguna/kata sandi) yang hanya bisa
 *    dibaca server; identitasnya diambil dari `/api/points`.
 *
 * Cookie sesi password bersifat httpOnly, jadi klien tidak dapat
 * membacanya langsung dan harus bertanya ke server.
 */
export function useSessionUser(): {
  user: SessionUser | null
  status: SessionUserStatus
  source: "google" | "password" | null
} {
  const { data: session, status: nextAuthStatus } = useSession()
  const [passwordUser, setPasswordUser] = useState<PasswordIdentity | null>(null)
  const [passwordChecked, setPasswordChecked] = useState(false)

  useEffect(() => {
    let active = true
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 6000)

    fetch("/api/points", { cache: "no-store", signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((data: { authenticated?: boolean; username?: unknown } | null) => {
        if (!active) return
        if (data?.authenticated && data.username) {
          setPasswordUser({ username: String(data.username) })
        } else {
          setPasswordUser(null)
        }
      })
      .catch(() => {
        if (active) setPasswordUser(null)
      })
      .finally(() => {
        clearTimeout(timeout)
        if (active) setPasswordChecked(true)
      })

    return () => {
      active = false
      clearTimeout(timeout)
      controller.abort()
    }
  }, [])

  const googleUser = session?.user
  const user: SessionUser | null = googleUser
    ? {
        name: googleUser.name || googleUser.email || "Pelajar",
        username: googleUser.email ?? undefined,
        email: googleUser.email ?? null,
        image: googleUser.image ?? null,
      }
    : passwordUser
      ? { name: passwordUser.username, username: passwordUser.username, image: null }
      : null

  const status: SessionUserStatus = googleUser
    ? "authenticated"
    : nextAuthStatus === "loading" || !passwordChecked
      ? "loading"
      : passwordUser
        ? "authenticated"
        : "unauthenticated"

  return {
    user,
    status,
    source: googleUser ? "google" : passwordUser ? "password" : null,
  }
}
