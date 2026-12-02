"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw } from "lucide-react"
import { makeQuestions } from "@/lib/catalog"
import { dbGetSafe, dbUpdateSafe, type ProgressRecord } from "@/lib/db"
import { useUserPoints } from "@/hooks/useUserPoints"
import { calculateAccuracyPoints } from "@/lib/learning-points"
import { HubShell } from "@/components/learning/hub-shell"
import { Latex } from "@/components/learning/latex"
import { useDetailContext } from "@/components/learning/use-detail-context"
import { backHref, chapterKey } from "@/lib/learning-routes"
import { curricula } from "@/lib/catalog"
import { useNetworkStatus } from "@/hooks/useNetworkStatus"

export function BankSoalDetail() {
  const { ready, context } = useDetailContext("bank-soal")
  const { isOnline } = useNetworkStatus()
  const { addPoints } = useUserPoints()

  const target = context?.target ?? null
  const filters = context?.filters ?? null
  const chapter = target?.chapter ?? ""
  const courseId = target?.courseId ?? ""
  const key = courseId && chapter ? chapterKey(courseId, chapter) : ""
  const curriculum = filters?.curriculum ?? curricula[0]
  const level = filters?.level ?? target?.level ?? "X"

  const questions = useMemo(
    () => (target ? makeQuestions(target.courseId, target.chapter) : []),
    [target]
  )

  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [selected, setSelected] = useState<number | null>(null)
  const [checked, setChecked] = useState(false)
  const [summary, setSummary] = useState<{ correct: number; wrong: number; earned: number } | null>(null)
  const [pointNotice, setPointNotice] = useState<string | null>(null)
  const [storageError, setStorageError] = useState<string | null>(null)
  const [loaded, setLoaded] = useState(false)
  const [readFailed, setReadFailed] = useState(false)
  const [completedNotice, setCompletedNotice] = useState<string | null>(null)

  // Muat posisi soal terakhir; jawaban tidak dipersistensikan (sesuai aturan lama).
  useEffect(() => {
    if (!ready || !target || !key) return
    let active = true
    void dbGetSafe<ProgressRecord>("progress", key).then((result) => {
      if (!active) return
      if (result.ok) {
        const saved = result.value
        if (saved && questions.length > 0) {
          setIndex(Math.max(0, Math.min(questions.length - 1, saved.lastQuestionIndex || 0)))
        }
      } else {
        setStorageError(`Progres latihan tidak dapat dibaca: ${result.error}`)
        setReadFailed(true)
      }
      setLoaded(true)
    })
    return () => {
      active = false
    }
  }, [ready, target, key, questions.length])

  const persist = useCallback(
    async (nextIndex: number, markCompleted: boolean) => {
      if (!target || !key) return { ok: false as const, error: "Bab tidak valid." }
      const result = await dbUpdateSafe<ProgressRecord>("progress", key, (current) => ({
        value: {
          key,
          courseId: target.courseId,
          chapter: target.chapter,
          curriculum,
          level: target.level,
          // completed tidak pernah kembali false.
          completed: current?.completed === true || markCompleted,
          lastQuestionIndex: nextIndex,
          updatedAt: Date.now(),
        },
      }))
      if (!result.ok) {
        setStorageError(`Progres latihan gagal disimpan: ${result.error}`)
      }
      return result
    },
    [target, key, curriculum, level]
  )

  useEffect(() => {
    if (!loaded || readFailed || !target) return
    const timer = window.setTimeout(() => {
      void persist(index, false)
    }, 300)
    return () => window.clearTimeout(timer)
  }, [index, loaded, readFailed, target, persist])

  if (!ready) {
    return (
      <HubShell section="bank-soal">
        <p className="hub-lead">Memuat latihan…</p>
      </HubShell>
    )
  }

  if (!context?.target || !target || context.invalidQuery || !questions.length) {
    return (
      <HubShell section="bank-soal">
        <div style={{ maxWidth: 640 }}>
          <a className="detail-back" href="/bank-soal">
            <ArrowLeft size={16} aria-hidden="true" /> Kembali ke daftar bab
          </a>
          <h1 style={{ marginTop: 16 }}>Bab tidak ditemukan</h1>
          <p className="hub-lead">Bab yang kamu buka tidak tersedia. Pilih bab dari daftar.</p>
        </div>
      </HubShell>
    )
  }

  const question = questions[index]
  if (!question) {
    return (
      <HubShell section="bank-soal">
        <div style={{ maxWidth: 640 }}>
          <a className="detail-back" href="/bank-soal">
            <ArrowLeft size={16} aria-hidden="true" /> Kembali ke daftar bab
          </a>
          <h1 style={{ marginTop: 16 }}>Soal tidak tersedia</h1>
          <p className="hub-lead">Soal bab ini belum dapat dimuat. Coba muat ulang halaman.</p>
        </div>
      </HubShell>
    )
  }
  const answeredCount = Object.keys(answers).length
  const allAnswered = answeredCount >= questions.length

  const choose = (optionIndex: number) => {
    setSelected(optionIndex)
    setAnswers((old) => ({ ...old, [index]: optionIndex }))
    setChecked(true)
  }

  const move = (by: number) => {
    const next = Math.max(0, Math.min(questions.length - 1, index + by))
    setIndex(next)
    setSelected(answers[next] ?? null)
    setChecked(false)
  }

  const finish = async () => {
    if (summary) return
    const correct = questions.reduce(
      (sum, item, idx) => sum + (answers[idx] === item.answer ? 1 : 0),
      0
    )
    const result = calculateAccuracyPoints(correct, questions.length, "bank-soal")
    setChecked(true)
    setSummary(result)
    const sessionKey = `quiz:${courseId}:${chapter}:${Date.now()}`
    addPoints(result.earned, sessionKey)
    setPointNotice(
      isOnline
        ? `Latihan selesai! Benar ${correct}/${questions.length} (Salah ${result.wrong}) → +${result.earned} poin belajar!`
        : `Latihan selesai! Benar ${correct}/${questions.length} (Salah ${result.wrong}) → +${result.earned} poin (Poin tersimpan lokal)`
    )
    if (allAnswered) {
      const saved = await persist(index, true)
      if (saved.ok) setCompletedNotice("Latihan ditandai selesai. Status bab diperbarui.")
    }
  }

  const restart = () => {
    setAnswers({})
    setIndex(0)
    setSelected(null)
    setChecked(false)
    setSummary(null)
    setCompletedNotice(null)
    setPointNotice(null)
    void persist(0, false)
  }

  return (
    <HubShell section="bank-soal">
      <div className="bank-soal-main">
        <a className="detail-back" href={filters ? backHref("bank-soal", filters) : "/bank-soal"}>
          <ArrowLeft size={16} aria-hidden="true" /> Kembali ke daftar bab
        </a>

        <div className="bank-question-top">
          <div>
            <span className="detail-meta">
              {target.courseName} · {target.isUtbk ? "UTBK–SNBT" : `Kelas ${target.level}`} · Latihan bab
            </span>
            <h1>{chapter}</h1>
          </div>
          <span className="detail-chip">{questions.length} soal · pembahasan</span>
        </div>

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
                onClick={() => choose(optionIndex)}
                className={`${selected === optionIndex ? "picked" : ""} ${
                  checked && optionIndex === question.answer ? "right" : ""
                }`}
              >
                <span>{String.fromCharCode(65 + optionIndex)}</span>
                <Latex>{option}</Latex>
                {checked && optionIndex === question.answer && <CheckCircle2 size={16} />}
              </button>
            ))}
          </div>
          {checked && (
            <div className="explanation">
              <b>{selected === question.answer ? "Tepat." : "Pembahasan"}</b>
              <p>
                <Latex>{question.explanation}</Latex>
              </p>
            </div>
          )}
        </div>

        <div className="bank-nav">
          <button
            type="button"
            className="hub-button subtle"
            onClick={() => move(-1)}
            disabled={index === 0}
          >
            <ArrowLeft size={16} /> Sebelumnya
          </button>
          <span className="bank-nav__spacer" />
          {index < questions.length - 1 ? (
            <button type="button" className="hub-button" onClick={() => move(1)}>
              Berikutnya <ArrowRight size={16} />
            </button>
          ) : (
            <button type="button" className="hub-button" onClick={() => void finish()} disabled={summary !== null}>
              Selesai <CheckCircle2 size={16} />
            </button>
          )}
        </div>

        {summary && (
          <div className="hub-summary bank-summary">
            <span>
              Benar <b>{summary.correct}/{questions.length}</b> · Salah <b>{summary.wrong}</b> →{" "}
              <b>+{summary.earned} poin belajar</b>
            </span>
            <button type="button" className="hub-button subtle" onClick={restart}>
              <RotateCcw size={15} /> Ulangi latihan
            </button>
          </div>
        )}
        {summary && !allAnswered && (
          <p className="bank-finish-note">
            Jawab seluruh {questions.length} soal lalu tekan Selesai untuk menandai bab ini selesai.
          </p>
        )}
        {completedNotice && <p className="hub-notice" role="status">{completedNotice}</p>}
        {pointNotice && <p className="hub-notice" role="status">{pointNotice}</p>}
        {storageError && (
          <p className="storage-error" role="alert">
            {storageError}
          </p>
        )}
      </div>
    </HubShell>
  )
}
