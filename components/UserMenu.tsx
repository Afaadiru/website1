"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Link from "next/link"
import { signOut } from "next-auth/react"
import { ChevronDown, LogOut, Award, Settings } from "lucide-react"
import { useNetworkStatus } from "@/hooks/useNetworkStatus"
import { useSessionUser } from "@/hooks/useSessionUser"
import { useUserPoints } from "@/hooks/useUserPoints"
import { clearCachedOwner } from "@/lib/identity"

const MENU_ID = "user-menu-panel"

export function UserMenu({ className = "hub-account" }: { className?: string }) {
  const { user, status } = useSessionUser()
  const { isOnline } = useNetworkStatus()
  const { points, pendingPoints } = useUserPoints()
  const [open, setOpen] = useState(false)
  const [panelShift, setPanelShift] = useState(0)
  const [openUp, setOpenUp] = useState(false)
  const [imgFailed, setImgFailed] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  const close = useCallback((restoreFocus = false) => {
    setOpen(false)
    if (restoreFocus) buttonRef.current?.focus()
  }, [])

  /**
   * Panel default-nya `right:0`. Jika sisi kiri panel akan keluar viewport
   * (mis. tombol ada di sidebar kiri), geser panel secukupnya agar tetap
   * terlihat utuh di lebar layar berapa pun.
   */
  const openMenu = useCallback(() => {
    const root = rootRef.current
    if (root && typeof window !== "undefined") {
      const rect = root.getBoundingClientRect()
      const margin = 12
      const width = Math.min(256, window.innerWidth - 32)
      const leftEdge = rect.right - width
      const maxLeft = window.innerWidth - width - margin
      setPanelShift(Math.min(Math.max(margin, leftEdge), maxLeft) - leftEdge)
      // Tombol di paruh bawah layar: buka panel ke atas agar tetap terlihat.
      setOpenUp(rect.bottom > window.innerHeight / 2)
    }
    setOpen(true)
  }, [])

  useEffect(() => {
    if (!open) return
    const onResize = () => openMenu()
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [open, openMenu])

  useEffect(() => {
    if (!open) return

    const onDocPointerDown = (e: MouseEvent | TouchEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) close()
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault()
        close(true)
      }
    }

    document.addEventListener("mousedown", onDocPointerDown)
    document.addEventListener("touchstart", onDocPointerDown)
    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.removeEventListener("mousedown", onDocPointerDown)
      document.removeEventListener("touchstart", onDocPointerDown)
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [open, close])

  // Navigasi keyboard di dalam dropdown (ArrowDown/ArrowUp/Home/End)
  const onPanelKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return
    const items = Array.from(panelRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? [])
    if (items.length === 0) return
    e.preventDefault()
    const active = document.activeElement as HTMLElement | null
    const index = active ? items.indexOf(active) : -1
    let next = 0
    if (e.key === "ArrowDown") next = index < 0 ? 0 : (index + 1) % items.length
    if (e.key === "ArrowUp") next = index < 0 ? items.length - 1 : (index - 1 + items.length) % items.length
    if (e.key === "End") next = items.length - 1
    items[next]?.focus()
  }

  if (status !== "authenticated" || !user) {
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

  const name = user.name || user.email || "Pelajar"
  const initials =
    name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "P"

  return (
    <div className="relative inline-block" ref={rootRef}>
      <button
        ref={buttonRef}
        id="user-menu-trigger"
        type="button"
        onClick={() => (open ? close() : openMenu())}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" && !open) {
            e.preventDefault()
            openMenu()
          }
        }}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls={open ? MENU_ID : undefined}
        title={name}
        className="flex max-w-full items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-800 shadow-sm transition-colors hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700/30 focus-visible:ring-offset-1 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-800"
      >
        {user.image && !imgFailed ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={user.image}
            alt=""
            width={32}
            height={32}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-8 w-8 shrink-0 rounded-full object-cover"
          />
        ) : (
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-700 text-xs font-semibold leading-none text-white"
          >
            {initials}
          </span>
        )}
        <span className="max-w-[150px] truncate text-left">{name}</span>
        <ChevronDown
          size={15}
          aria-hidden="true"
          className={`shrink-0 text-slate-500 transition-transform duration-150 dark:text-slate-400 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div
          id={MENU_ID}
          ref={panelRef}
          role="menu"
          aria-labelledby="user-menu-trigger"
          onKeyDown={onPanelKeyDown}
          style={panelShift ? { transform: `translateX(${panelShift}px)` } : undefined}
          className={`absolute right-0 z-50 w-64 max-w-[calc(100vw-2rem)] rounded-md border border-slate-200 bg-white p-1.5 text-sm text-slate-700 shadow-lg ring-1 ring-black/5 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:ring-white/10 ${openUp ? "bottom-full mb-2" : "mt-2"}`}
        >
          {/* Header: nama lengkap + email */}
          <div className="px-3 py-2.5" role="none">
            <p className="truncate font-semibold text-slate-900 dark:text-slate-50">{name}</p>
            {user.email && (
              <p className="mt-0.5 truncate text-xs font-normal text-slate-500 dark:text-slate-400">{user.email}</p>
            )}
            <span className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
              <Award size={13} aria-hidden="true" />
              <span>{points} Poin Belajar</span>
              {pendingPoints > 0 && <span className="text-amber-700 dark:text-amber-400">(lokal)</span>}
            </span>
          </div>

          {/* Garis pemisah */}
          <div className="my-1 h-px bg-slate-200 dark:bg-slate-700" role="none" />

          {/* Body: pengaturan/peringkat, lalu keluar */}
          <Link
            href="/ranking"
            role="menuitem"
            tabIndex={-1}
            onClick={() => close()}
            className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm text-slate-700 outline-none transition-colors hover:bg-slate-100 focus-visible:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800 dark:focus-visible:bg-slate-800"
          >
            <Settings size={15} aria-hidden="true" className="shrink-0 text-slate-500 dark:text-slate-400" />
            <span>Peringkat &amp; Poin Saya</span>
          </Link>

          <button
            type="button"
            role="menuitem"
            tabIndex={-1}
            onClick={() => {
              close()
              clearCachedOwner()
              // Bersihkan kedua jalur login: cookie password dan sesi NextAuth.
              const clearPassword = fetch("/api/auth/logout", {
                method: "POST",
                credentials: "same-origin",
              }).catch(() => undefined)
              const clearGoogle = signOut({ redirect: false }).catch(() => undefined)
              void Promise.allSettled([clearPassword, clearGoogle]).finally(() => {
                window.location.assign("/")
              })
            }}
            className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm font-medium text-red-600 outline-none transition-colors hover:bg-red-50 focus-visible:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/50 dark:focus-visible:bg-red-950/50"
          >
            <LogOut size={15} aria-hidden="true" className="shrink-0" />
            <span>Keluar</span>
          </button>
        </div>
      )}
    </div>
  )
}
