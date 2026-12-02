"use client"

import { useCallback, useEffect, useState } from "react"
import { ArrowLeft, ArrowRight, CheckCircle2, Clock3, DatabaseZap, PlayCircle } from "lucide-react"
import { curricula } from "@/lib/catalog"
import { getSnbtQuestions } from "@/lib/snbt-bank"
import { useUserPoints } from "@/hooks/useUserPoints"
import { HubShell } from "@/components/learning/hub-shell"
import { useDetailContext } from "@/components/learning/use-detail-context"
import {
  backHref,
  listHref,
  tryoutWorkHref,
  type Section,
} from "@/lib/learning-routes"
import {
  createTryoutSession,
  finalizeTryout,
  getTryoutSession,
  TRYOUT_DURATION_SEC,
  TRYOUT_TOTAL,
  type TryoutSession,
} from "@/lib/tryout-session"
import { flushOutbox } from "@/lib/sync-queue"

const SECTION: Section = "tryout"

export function TryoutPrep() {
  const { ready, context } = useDetailContext(SECTION)
  const { ownerId, identityReady, addPoints } = useUserPoints()

  const target = context?.target ?? null
  const filters = context?.filters ?? null
  const curriculum = filters?.curriculum ?? curricula[0]
  const courseId = target?.courseId ?? ""
  const chapter = target?.chapter ?? ""
  const snbtBank = courseId && chapter ? getSnbtQuestions(courseId, chapter) : null
  const usesSnbtBank = Boolean(snbtBank?.length)
  const totalSoal = snbtBank?.length || TRYOUT_TOTAL

  const [session, setSession] = useState<TryoutSession | null>(null)
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const settle = useCallback(
    async (loaded: TryoutSession | null) => {
      setSession(loaded)
      if (!loaded) return
      if (loaded.phase === "finalizing") {
        setBusy(true)
        const finalized = await finalizeTryout({
          owner: ownerId,
          courseId: loaded.courseId,
          chapter: loaded.chapter,
          awardPoints: addPoints,
        })
        setBusy(false)
        if (!finalized.ok) {
          setError(`Finalisasi tryout gagal dilanjutkan: ${finalized.error}`)
          return
        }
        setSession(finalized.value.session)
        void flushOutbox()
        return
      }
      if (loaded.phase === "active" && Date.now() >= loaded.endsAt) {
        setBusy(true)
        const finalized = await finalizeTryout({
          owner: ownerId,
          courseId: loaded.courseId,
          chapter: loaded.chapter,
          awardPoints: addPoints,
        })
        setBusy(false)
        if (!finalized.ok) {
          setError(`Waktu habis, tetapi finalisasi gagal: ${finalized.error}`)
          return
        }
        setSession(finalized.value.session)
        void flushOutbox()
      }
    },
    [ownerId, addPoints]
  )

  useEffect(() => {
    if (!ready || !target || !courseId || !chapter) return
    if (!identityReady) return
    let active = true
    setLoading(true)
    setError(null)
    void getTryoutSession(ownerId, courseId, chapter).then((result) => {
      if (!active) return
      if (!result.ok) {
        setError(`Sesi tryout tidak dapat dibaca: ${result.error}`)
        setLoading(false)
        return
      }
      void settle(result.value ?? null).finally(() => {
        if (active) setLoading(false)
      })
    })
    return () => {
      active = false
    }
  }, [ready, target, courseId, chapter, ownerId, identityReady, settle])

  const start = async () => {
    if (!target || !identityReady || busy) return
    setBusy(true)
    setError(null)
    const created = await createTryoutSession({
      owner: ownerId,
      courseId: target.courseId,
      chapter: target.chapter,
      curriculum,
      level: target.level,
    })
    setBusy(false)
    if (!created.ok) {
      setError(`Tryout tidak dapat dimulai: ${created.error}`)
      return
    }
    if (created.value.session.phase === "finalized") {
      setSession(created.value.session)
      return
    }
    window.location.assign(tryoutWorkHref(target.courseId, target.chapter))
  }

  if (!ready) {
    return (
      <HubShell section={SECTION}>
        <p className="hub-lead">Memuat tryout…</p>
      </HubShell>
    )
  }

  if (!context?.target || !target || context.invalidQuery) {
    return (
      <HubShell section={SECTION}>
        <div style={{ maxWidth: 640 }}>
          <a className="detail-back" href="/tryout">
            <ArrowLeft size={16} aria-hidden="true" /> Kembali ke daftar bab
          </a>
          <h1 style={{ marginTop: 16 }}>Bab tidak ditemukan</h1>
          <p className="hub-lead">Bab yang kamu buka tidak tersedia. Pilih bab dari daftar.</p>
        </div>
      </HubShell>
    )
  }

  const result = session?.phase === "finalized" ? session.result : null
  const activeSession = session?.phase === "active"
  const finalizing = session?.phase === "finalizing"

  return (
    <HubShell section={SECTION}>
      <div className="tryout-prep-main">
        <a className="detail-back" href={filters ? backHref(SECTION, filters) : "/tryout"}>
          <ArrowLeft size={16} aria-hidden="true" /> Kembali ke daftar bab
        </a>

        <div className="tryout-prep-card" style={{ marginTop: 18 }}>
          <span className="detail-meta">
            Tryout · {target.courseName} · {target.isUtbk ? "UTBK–SNBT" : `Kelas ${target.level}`}
          </span>
          <h1>{chapter}</h1>
          <p className="tryout-prep-lead">
            Simulasi {totalSoal} soal dengan batas waktu. Timer baru berjalan setelah kamu menekan
            Mulai tryout.
          </p>
          {usesSnbtBank && (
            <p className="tryout-bank-label">
              Latihan dari bank soal SNBT 2026 · bukan soal resmi
            </p>
          )}

          <div className="tryout-facts" aria-label="Informasi tryout">
            <div className="tryout-fact">
              <b>{totalSoal}</b>
              <span>soal</span>
            </div>
            <div className="tryout-fact">
              <b>{TRYOUT_DURATION_SEC / 60}</b>
              <span>menit</span>
            </div>
            <div className="tryout-fact">
              <b>1×</b>
              <span>sesi aktif</span>
            </div>
          </div>

          <div className="tryout-note">
            <DatabaseZap size={17} aria-hidden="true" />
            <span>
              Jawaban disimpan lokal setiap kali dipilih dan timer tetap berjalan meskipun
              halaman ditutup atau sinyal putus. Setelah selesai, hasil disimpan lokal lalu
              disinkronkan saat online.
            </span>
          </div>

          {error && (
            <p className="storage-error" role="alert">
              {error}
            </p>
          )}

          {loading || !identityReady ? (
            <p className="hub-lead">Memeriksa sesi tryout…</p>
          ) : result ? (
            <div className="tryout-result">
              <h2>Tryout selesai</h2>
              <p>
                Benar <strong>{result.score}/{result.total}</strong> · Salah{" "}
                <strong>{result.wrong}</strong> → <strong>+{result.earned} poin</strong>. Hasil
                tersimpan lokal dan akan disinkronkan otomatis saat online.
              </p>
              <div className="tryout-actions">
                <button type="button" className="hub-button" onClick={() => void start()} disabled={busy}>
                  <PlayCircle size={16} /> Mulai tryout baru
                </button>
                <a className="hub-button subtle" href={listHref(SECTION, filters ?? { curriculum, level: target.level, courseId })}>
                  Kembali ke daftar bab
                </a>
              </div>
            </div>
          ) : activeSession ? (
            <div className="tryout-actions">
              <a className="hub-button" href={tryoutWorkHref(target.courseId, target.chapter)}>
                <PlayCircle size={16} /> Lanjutkan tryout
              </a>
              <a className="hub-button subtle" href={filters ? backHref(SECTION, filters) : "/tryout"}>
                Kembali
              </a>
            </div>
          ) : finalizing ? (
            <>
              <p className="hub-lead">Menyelesaikan tryout…</p>
              {error && session && (
                <div className="tryout-actions">
                  <button type="button" className="hub-button" onClick={() => void settle(session)}>
                    Coba finalisasi lagi
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="tryout-actions">
              <button type="button" className="hub-button" onClick={() => void start()} disabled={busy}>
                <PlayCircle size={16} /> Mulai tryout
              </button>
              <span className="detail-chip">
                <Clock3 size={14} aria-hidden="true" /> 30 menit · 20 soal
              </span>
            </div>
          )}

          {session?.phase === "finalized" && (
            <p className="bank-finish-note">
              <CheckCircle2 size={14} aria-hidden="true" /> Sesi ini sudah final. Mulai lagi akan
              memakai ID attempt baru.
            </p>
          )}
        </div>
      </div>
    </HubShell>
  )
}
