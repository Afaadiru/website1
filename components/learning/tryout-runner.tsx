"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { ArrowLeft, ArrowRight, CheckCircle2, Clock3, LogOut } from "lucide-react"
import { curricula, makeQuestions } from "@/lib/catalog"
import { useUserPoints } from "@/hooks/useUserPoints"
import { useDetailContext } from "@/components/learning/use-detail-context"
import { Latex } from "@/components/learning/latex"
import { listHref, tryoutPrepHref, type Section } from "@/lib/learning-routes"
import {
  finalizeTryout,
  getTryoutSession,
  saveTryoutAnswer,
  saveTryoutIndex,
  tryoutSessionKey,
  type TryoutResult,
  type TryoutSession,
} from "@/lib/tryout-session"
import { flushOutbox } from "@/lib/sync-queue"

const SECTION: Section = "tryout"
const CHANNEL = "triks-tryout-session"

function formatRemaining(ms: number) {
  const total = Math.max(0, Math.ceil(ms / 1000))
  const minutes = Math.floor(total / 60)
  const seconds = total % 60
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`
}

export function TryoutRunner() {
  const { ready, context } = useDetailContext(SECTION)
  const { ownerId, identityReady, addPoints } = useUserPoints()

  const target = context?.target ?? null
  const filters = context?.filters ?? null
  const curriculum = filters?.curriculum ?? curricula[0]
  const courseId = target?.courseId ?? ""
  const chapter = target?.chapter ?? ""
  const prepHref = target ? tryoutPrepHref(target.courseId, target.chapter) : "/tryout"
  const backListHref = target
    ? listHref(SECTION, filters ?? { curriculum, level: target.level, courseId })
    : "/tryout"

  const [session, setSession] = useState<TryoutSession | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [now, setNow] = useState(() => Date.now())
  const [finalizing, setFinalizing] = useState(false)
  const [result, setResult] = useState<TryoutResult | null>(null)
  const finalizeRef = useRef(false)
  const channelRef = useRef<BroadcastChannel | null>(null)

  const finalize = useCallback(async () => {
    if (!session || session.phase === "finalized" || finalizeRef.current) {
      if (session?.phase === "finalized" && session.result) setResult(session.result)
      return
    }
    finalizeRef.current = true
    setFinalizing(true)
    setError(null)
    const finalized = await finalizeTryout({
      owner: ownerId,
      courseId: session.courseId,
      chapter: session.chapter,
      awardPoints: addPoints,
    })
    finalizeRef.current = false
    setFinalizing(false)
    if (!finalized.ok) {
      setError(`Finalisasi tryout gagal: ${finalized.error}. Coba lagi.`)
      return
    }
    setSession(finalized.value.session)
    setResult(finalized.value.result)
    void flushOutbox()
    try {
      channelRef.current?.postMessage({ type: "finalized", key: session.key })
    } catch {
      // BroadcastChannel opsional.
    }
  }, [session, ownerId, addPoints])

  // Muat sesi; URL kerja tanpa sesi diarahkan ke persiapan.
  useEffect(() => {
    if (!ready || !target || !identityReady) return
    let active = true
    setLoading(true)
    setError(null)
    void getTryoutSession(ownerId, target.courseId, target.chapter).then((loaded) => {
      if (!active) return
      if (!loaded.ok) {
        setError(`Sesi tryout tidak dapat dibaca: ${loaded.error}`)
        setLoading(false)
        return
      }
      if (!loaded.value) {
        window.location.replace(prepHref)
        return
      }
      setSession(loaded.value)
      if (loaded.value.phase === "finalized" && loaded.value.result) {
        setResult(loaded.value.result)
      }
      setLoading(false)
    })
    return () => {
      active = false
    }
  }, [ready, target, ownerId, identityReady, prepHref])

  // Timer selalu berjalan dari endsAt absolut.
  useEffect(() => {
    if (!session || session.phase !== "active") return
    setNow(Date.now())
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [session?.phase, session?.endsAt])

  const expired = Boolean(session && now >= session.endsAt)

  useEffect(() => {
    if (!session) return
    if (session.phase === "finalizing") {
      void finalize()
      return
    }
    if (session.phase === "active" && expired) {
      void finalize()
    }
  }, [session, session?.phase, expired, finalize])

  // Sinkronkan dua tab: jawaban/finalisasi dari tab lain.
  useEffect(() => {
    if (typeof window === "undefined" || typeof BroadcastChannel === "undefined") return
    if (!target) return
    const channel = new BroadcastChannel(CHANNEL)
    channelRef.current = channel
    channel.onmessage = () => {
      void getTryoutSession(ownerId, target.courseId, target.chapter).then((loaded) => {
        if (!loaded.ok || !loaded.value) return
        setSession(loaded.value)
        if (loaded.value.phase === "finalized" && loaded.value.result) setResult(loaded.value.result)
      })
    }
    return () => {
      channel.close()
      channelRef.current = null
    }
  }, [ownerId, target])

  // Muat ulang sesi saat tab kembali terlihat; refresh/Back tidak merusak sesi.
  useEffect(() => {
    if (!target) return
    const onVisible = () => {
      if (document.visibilityState !== "visible") return
      void getTryoutSession(ownerId, target.courseId, target.chapter).then((loaded) => {
        if (!loaded.ok || !loaded.value) return
        setSession(loaded.value)
        if (loaded.value.phase === "finalized" && loaded.value.result) setResult(loaded.value.result)
      })
    }
    document.addEventListener("visibilitychange", onVisible)
    return () => document.removeEventListener("visibilitychange", onVisible)
  }, [ownerId, target])

  const questions = target ? makeQuestions(target.courseId, target.chapter) : []
  const index = session?.questionIndex ?? 0
  const question = questions[index]
  const selected = session ? session.answers[String(index)] ?? null : null

  const choose = async (optionIndex: number) => {
    if (!session || session.phase !== "active") return
    if (Date.now() >= session.endsAt) {
      setNow(Date.now())
      void finalize()
      return
    }
    const optimistic: TryoutSession = {
      ...session,
      answers: { ...session.answers, [String(index)]: optionIndex },
    }
    setSession(optimistic)
    const saved = await saveTryoutAnswer({
      owner: ownerId,
      courseId: session.courseId,
      chapter: session.chapter,
      questionIndex: index,
      optionIndex,
    })
    if (!saved.ok) {
      setError(`Jawaban gagal disimpan: ${saved.error}`)
      return
    }
    if (saved.value.expired) {
      setNow(Date.now())
      void finalize()
      return
    }
    if (saved.value.session) setSession(saved.value.session)
    try {
      channelRef.current?.postMessage({ type: "answer", key: session.key, index })
    } catch {
      // BroadcastChannel opsional.
    }
  }

  const move = async (by: number) => {
    if (!session || !target) return
    const next = Math.max(0, Math.min(questions.length - 1, index + by))
    setSession({ ...session, questionIndex: next })
    const saved = await saveTryoutIndex({
      owner: ownerId,
      courseId: target.courseId,
      chapter: target.chapter,
      questionIndex: next,
    })
    if (!saved.ok) setError(`Posisi soal gagal disimpan: ${saved.error}`)
  }

  const exit = () => {
    const confirmed = window.confirm(
      "Keluar dari tryout? Timer tetap berjalan dan jawaban yang sudah dipilih tetap tersimpan. Kamu bisa melanjutkan dari halaman persiapan."
    )
    if (confirmed) window.location.assign(prepHref)
  }

  if (!ready) {
    return <div className="tryout-runner"><div className="tryout-result-screen"><p className="hub-lead">Memuat tryout…</p></div></div>
  }

  if (!context?.target || !target || context.invalidQuery) {
    return (
      <div className="tryout-runner">
        <div className="tryout-result-screen">
          <div className="tryout-prep-card">
            <h1>Bab tidak ditemukan</h1>
            <p className="hub-lead">Bab yang kamu buka tidak tersedia.</p>
            <a className="hub-button" href="/tryout">Kembali ke daftar bab</a>
          </div>
        </div>
      </div>
    )
  }

  if (loading || !identityReady) {
    return <div className="tryout-runner"><div className="tryout-result-screen"><p className="hub-lead">Memeriksa sesi tryout…</p></div></div>
  }

  if (error && !session && !result) {
    return (
      <div className="tryout-runner">
        <div className="tryout-result-screen">
          <div className="tryout-prep-card">
            <h1>Tryout tidak dapat dibuka</h1>
            <p className="storage-error" role="alert">{error}</p>
            <div className="tryout-actions">
              <a className="hub-button" href={prepHref}>Kembali ke persiapan</a>
              <a className="hub-button subtle" href="/tryout">Daftar tryout</a>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!session && !result) {
    return <div className="tryout-runner"><div className="tryout-result-screen"><p className="hub-lead">Mengalihkan ke halaman persiapan…</p></div></div>
  }

  if (result || session?.phase === "finalized") {
    const finalResult = result ?? session?.result
    return (
      <div className="tryout-runner">
        <div className="tryout-result-screen">
          <div className="tryout-prep-card">
            <span className="detail-meta">Tryout selesai · {chapter}</span>
            <h1>Hasil tryout</h1>
            {finalResult ? (
              <div className="tryout-result">
                <h2>
                  Benar {finalResult.score}/{finalResult.total}
                </h2>
                <p>
                  Salah <strong>{finalResult.wrong}</strong> · <strong>+{finalResult.earned} poin</strong>.
                  Hasil disimpan lokal dan disinkronkan otomatis saat online.
                </p>
              </div>
            ) : (
              <p className="hub-lead">Hasil tidak tersedia.</p>
            )}
            {error && <p className="storage-error" role="alert">{error}</p>}
            <div className="tryout-actions">
              <a className="hub-button" href={backListHref}>Kembali ke daftar bab</a>
              <a className="hub-button subtle" href={prepHref}>Halaman persiapan</a>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (finalizing || session?.phase === "finalizing") {
    return (
      <div className="tryout-runner">
        <div className="tryout-result-screen">
          <div className="tryout-prep-card">
            <h1>Menyelesaikan tryout…</h1>
            <p className="hub-lead">Hasil sedang dihitung dan disimpan lokal.</p>
            {error && <p className="storage-error" role="alert">{error}</p>}
            {error && (
              <button type="button" className="hub-button" onClick={() => void finalize()}>
                Coba finalisasi lagi
              </button>
            )}
          </div>
        </div>
      </div>
    )
  }

  if (!session || !question) {
    return <div className="tryout-runner"><div className="tryout-result-screen"><p className="hub-lead">Soal tidak tersedia.</p></div></div>
  }

  const remainingMs = Math.max(0, session.endsAt - now)
  const urgent = remainingMs < 60_000

  return (
    <div className="tryout-runner">
      <header className="tryout-runner__bar">
        <div className="tryout-runner__bar-inner">
          <span className="tryout-runner__brand">
            <span className="mark" data-mark="triks" aria-hidden="true" />
            Tryout
          </span>
          <div className="tryout-runner__clock">
            <span className={`tryout-timer ${urgent ? "is-urgent" : ""}`} aria-live="polite">
              <Clock3 size={16} aria-hidden="true" />
              {formatRemaining(remainingMs)}
            </span>
            <button type="button" className="tryout-exit" onClick={exit}>
              <LogOut size={15} aria-hidden="true" /> Keluar
            </button>
          </div>
        </div>
      </header>

      <div className="tryout-runner__body">
        <div
          className="bank-progress"
          role="progressbar"
          aria-label="Progres soal"
          aria-valuemin={1}
          aria-valuemax={questions.length}
          aria-valuenow={index + 1}
        >
          <span>
            Soal {index + 1} dari {questions.length}
          </span>
          <i>
            <b style={{ transform: `scaleX(${(index + 1) / questions.length})` }} />
          </i>
        </div>

        <div className="bank-question-panel">
          {question.passage && (
            <div className="question-passage" aria-label="Teks bacaan">
              {question.passage}
            </div>
          )}
          <p className="question-prompt">
            <Latex>{question.prompt}</Latex>
          </p>
          <div className="choices">
            {question.options.map((option, optionIndex) => (
              <button
                key={optionIndex}
                type="button"
                onClick={() => void choose(optionIndex)}
                disabled={expired}
                className={selected === optionIndex ? "picked" : ""}
              >
                <span>{String.fromCharCode(65 + optionIndex)}</span>
                <Latex>{option}</Latex>
              </button>
            ))}
          </div>
        </div>

        <div className="bank-nav">
          <button
            type="button"
            className="hub-button subtle"
            onClick={() => void move(-1)}
            disabled={index === 0}
          >
            <ArrowLeft size={16} /> Sebelumnya
          </button>
          <span className="bank-nav__spacer" />
          {index < questions.length - 1 ? (
            <button type="button" className="hub-button" onClick={() => void move(1)}>
              Berikutnya <ArrowRight size={16} />
            </button>
          ) : (
            <button type="button" className="hub-button" onClick={() => void finalize()} disabled={finalizing}>
              Selesai <CheckCircle2 size={16} />
            </button>
          )}
        </div>

        {expired && <p className="storage-error" role="alert">Waktu habis. Tryout sedang difinalisasi.</p>}
        {error && <p className="storage-error" role="alert">{error}</p>}
      </div>
    </div>
  )
}
