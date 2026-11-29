"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { signOut, useSession } from "next-auth/react"
import { ChevronDown, LogOut, Award, Settings } from "lucide-react"
import { useNetworkStatus } from "@/hooks/useNetworkStatus"
import { useUserPoints } from "@/hooks/useUserPoints"

export function UserMenu({ className = "hub-account" }: { className?: string }) {
  const { data: session, status } = useSession()
  const { isOnline } = useNetworkStatus()
  const { points, pendingPoints } = useUserPoints()
  const [open, setOpen] = useState(false)
  const [imgFailed, setImgFailed] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    document.addEventListener("mousedown", onDocClick)
    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.removeEventListener("mousedown", onDocClick)
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [])

  if (status !== "authenticated" || !session?.user) {
    return (
      <Link
        href="/masuk"
        className={className}
        title={!isOnline ? "Butuh internet untuk login baru (sesi lama tetap aktif)" : undefined}
      >
        Masuk
      </Link>
    )
  }

  const name = session.user.name || session.user.email || "Pelajar"
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

  return (
    <div className="relative inline-block" ref={menuRef}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        className="inline-flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-800 shadow-sm transition hover:border-slate-300 hover:bg-slate-50"
      >
        {session.user.image && !imgFailed ? (
          <img
            src={session.user.image}
            alt={name}
            width={32}
            height={32}
            onError={() => setImgFailed(true)}
            className="h-8 w-8 shrink-0 rounded-full object-cover"
          />
        ) : (
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-700 text-xs font-semibold text-white">
            {initials}
          </span>
        )}
        <span className="max-w-[120px] truncate text-left md:max-w-[150px]">{name}</span>
        <ChevronDown
          size={15}
          aria-hidden="true"
          className={`shrink-0 text-slate-500 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 z-50 mt-2 w-64 rounded-lg border border-slate-200 bg-white p-1.5 text-sm text-slate-700 shadow-lg"
        >
          {/* Header dropdown: Nama Lengkap, Email, dan Poin */}
          <div className="px-3 py-2.5">
            <div className="truncate font-semibold text-slate-900">{name}</div>
            {session.user.email && (
              <div className="mt-0.5 truncate text-xs text-slate-500">{session.user.email}</div>
            )}
            <div className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700">
              <Award size={13} aria-hidden="true" />
              <span>{points} Poin Belajar</span>
              {pendingPoints > 0 && <span className="text-amber-700">(tersimpan lokal)</span>}
            </div>
          </div>

          <hr className="my-1 border-slate-200" />

          {/* Body dropdown */}
          <Link
            href="/ranking"
            role="menuitem"
            onClick={() => setOpen(false)}
            className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm text-slate-700 transition hover:bg-slate-100"
          >
            <Settings size={15} aria-hidden="true" className="text-slate-500" />
            <span>Peringkat &amp; Poin Saya</span>
          </Link>

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false)
              void signOut({ callbackUrl: "/masuk" })
            }}
            className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm font-medium text-red-600 transition hover:bg-red-50"
          >
            <LogOut size={15} aria-hidden="true" />
            <span>Keluar</span>
          </button>
        </div>
      )}
    </div>
  )
}
