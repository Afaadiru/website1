"use client"

import { BookOpen, FileText, GraduationCap, Clock3, Trophy } from "lucide-react"
import { SyncStatus } from "@/components/SyncStatus"
import { ThemeToggle } from "@/components/ThemeToggle"
import { UserMenu } from "@/components/UserMenu"
import type { Section } from "@/lib/learning-routes"

const LINKS: { href: string; label: string; section: Section | "ranking"; icon: typeof BookOpen }[] = [
  { href: "/materi", label: "Materi", section: "materi", icon: BookOpen },
  { href: "/diktat", label: "Diktat", section: "diktat", icon: FileText },
  { href: "/bank-soal", label: "Bank soal", section: "bank-soal", icon: GraduationCap },
  { href: "/tryout", label: "Tryout", section: "tryout", icon: Clock3 },
  { href: "/ranking", label: "Peringkat", section: "ranking", icon: Trophy },
]

/**
 * Kerangka halaman belajar bersama. Navigasi memakai anchor dokumen agar
 * route daftar/detail tetap dapat dibuka dari shell offline.
 */
export function HubShell({
  section,
  children,
  mainClassName = "",
}: {
  section: Section | "ranking"
  children: React.ReactNode
  mainClassName?: string
}) {
  return (
    <div className="hub-shell">
      <aside className="hub-sidebar" aria-label="Ruang belajar">
        <div className="hub-sidebar__head">
          <a href="/" className="hub-brand" aria-label="Triks, beranda">
            <span className="mark" data-mark="triks" aria-hidden="true" />
            Triks
          </a>
        </div>

        <div className="hub-sidebar__menu">
          <span className="hub-sidebar__label">Ruang belajar</span>
          <nav className="hub-sidebar__nav" aria-label="Navigasi utama">
            {LINKS.map(({ href, label, section: linkSection, icon: Icon }) => (
              <a
                key={href}
                href={href}
                className={linkSection === section ? "active" : ""}
                aria-current={linkSection === section ? "page" : undefined}
              >
                <Icon size={15} aria-hidden="true" />
                {label}
              </a>
            ))}
          </nav>
        </div>

        <div className="hub-sidebar__foot">
          <div className="hub-sidebar__actions">
            <ThemeToggle />
            <SyncStatus />
            <UserMenu />
          </div>
        </div>
      </aside>

      <div className="hub-frame">
        <main className={`hub-main ${mainClassName}`.trim()}>{children}</main>
        <footer className="hub-footer">
          <div className="hub-footer-inner">
            <div>
              <a href="/" className="hub-brand">
                <span className="mark" data-mark="triks" aria-hidden="true" />
                Triks
              </a>
              <p>Belajar satu bab. Pahami sampai tuntas.</p>
            </div>
            <nav aria-label="Navigasi footer">
              {LINKS.map(({ href, label }) => (
                <a key={href} href={href}>
                  {label}
                </a>
              ))}
            </nav>
            <div className="hub-footer-legal">
              <span>© 2026 Triks</span>
              <span>Platform persiapan ujian SMA</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
