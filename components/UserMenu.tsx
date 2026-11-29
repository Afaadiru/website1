"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { signOut, useSession } from "next-auth/react"
import { ChevronDown, LogOut, Award } from "lucide-react"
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
    document.addEventListener("mousedown", onDocClick)
    return () => document.removeEventListener("mousedown", onDocClick)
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
        className="inline-flex items-center gap-2 rounded-full border border-slate-600/70 bg-slate-900/80 py-1 pl-1.5 pr-2.5 text-xs font-medium text-slate-100 hover:border-slate-500"
      >
        {session.user.image && !imgFailed ? (
          <img
            src={session.user.image}
            alt={name}
            width={24}
            height={24}
            onError={() => setImgFailed(true)}
            className="h-6 w-6 rounded-full object-cover"
          />
        ) : (
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600 text-[11px] font-bold text-white">
            {initials}
          </span>
        )}
        <span className="max-w-[110px] truncate">{name}</span>
        <ChevronDown size={13} aria-hidden="true" className="text-slate-400" />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 z-50 mt-2 w-56 rounded-xl border border-slate-700 bg-slate-900 p-2 text-xs text-slate-200 shadow-xl"
        >
          <div className="border-b border-slate-800 px-2 py-2">
            <div className="truncate font-semibold text-white">{name}</div>
            {session.user.email && (
              <div className="truncate text-[11px] text-slate-400">{session.user.email}</div>
            )}
            <div className="mt-1.5 inline-flex items-center gap-1 rounded-md bg-emerald-950/70 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
              <Award size={12} aria-hidden="true" />
              <span>{points} Poin Belajar</span>
              {pendingPoints > 0 && <span className="text-amber-300">(lokal)</span>}
            </div>
          </div>

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false)
              void signOut({ callbackUrl: "/masuk" })
            }}
            className="mt-1 flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-xs font-medium text-rose-300 hover:bg-rose-950/50"
          >
            <LogOut size={14} aria-hidden="true" />
            <span>Keluar</span>
          </button>
        </div>
      )}
    </div>
  )
}
