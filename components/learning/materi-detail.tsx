"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { ArrowLeft, ArrowRight, Award } from "lucide-react"
import katex from "katex"
import { curricula } from "@/lib/catalog"
import { getLesson } from "@/lib/learning-content"
import { makeQuestions } from "@/lib/catalog"
import { dbGetSafe, dbPutSafe, dbUpdateSafe, type NoteRecord, type ProgressRecord } from "@/lib/db"
import { useNetworkStatus } from "@/hooks/useNetworkStatus"
import { useUserPoints } from "@/hooks/useUserPoints"
import { DownloadButton } from "@/components/DownloadButton"
import { HubShell } from "@/components/learning/hub-shell"
import { Latex } from "@/components/learning/latex"
import { useDetailContext } from "@/components/learning/use-detail-context"
import {
  backHref,
  chapterKey,
  detailHref,
  type Section,
} from "@/lib/learning-routes"

const SECTION: Section = "materi"

/** Render teks TKA yang memuat rumus inline $...$ dengan KaTeX. */
function TkaText({ text }: { text: string }) {
  const parts = text.split(/\$([^$]+)\$/g)
  return (
    <>
      {parts.map((part, index) =>
        index % 2 ? (
          <span
            key={index}
            dangerouslySetInnerHTML={{
              __html: katex.renderToString(part, { throwOnError: false, output: "htmlAndMathml" }),
            }}
          />
        ) : (
          <span key={index}>{part}</span>
        )
      )}
    </>
  )
}

export function MateriDetail() {
  const { ready, context } = useDetailContext(SECTION)
  const { isOnline } = useNetworkStatus()
  const { awardedKeys, addPoints } = useUserPoints()

  const target = context?.target ?? null
  const filters = context?.filters ?? null
  const curriculum = filters?.curriculum ?? curricula[0]
  const lesson = useMemo(
    () => (target ? getLesson(curriculum, target.courseId, target.chapter) : null),
    [target, curriculum]
  )
  const questions = useMemo(
    () => (target ? makeQuestions(target.courseId, target.chapter) : []),
    [target]
  )

  const courseId = target?.courseId ?? ""
  const chapter = target?.chapter ?? ""
  const key = courseId && chapter ? chapterKey(courseId, chapter) : ""
  const awardedKey = courseId && chapter ? `tamat:${courseId}:${chapter}` : ""

  const [noteText, setNoteText] = useState("")
  const [noteSavedAt, setNoteSavedAt] = useState<number | null>(null)
  const [noteReady, setNoteReady] = useState(false)
  const [noteError, setNoteError] = useState<string | null>(null)
  const noteWriteSeq = useRef(0)

  const [pointNotice, setPointNotice] = useState<string | null>(null)
  const [storageError, setStorageError] = useState<string | null>(null)
  const [completedNotice, setCompletedNotice] = useState<string | null>(null)

  const persistProgress = useCallback(
    async (markCompleted: boolean) => {
      if (!target || !key) return { ok: false as const, error: "Bab tidak valid." }
      const result = await dbUpdateSafe<ProgressRecord>("progress", key, (current) => ({
        value: {
          key,
          courseId: target.courseId,
          chapter: target.chapter,
          curriculum,
          level: target.level,
          completed: current?.completed === true || markCompleted,
          lastQuestionIndex: current?.lastQuestionIndex ?? 0,
          updatedAt: Date.now(),
        },
      }))
      if (!result.ok) {
        setStorageError(`Progres materi gagal disimpan: ${result.error}`)
      }
      return result
    },
    [target, key, curriculum]
  )

  // Materi otomatis dianggap selesai saat dibuka (perilaku lama), sekaligus +5 poin.
  useEffect(() => {
    if (!ready || !target) return
    const result = addPoints(5, `belajar:${target.courseId}:${target.chapter}`)
    if (result.added) {
      setPointNotice(
        isOnline
          ? `+5 poin belajar materi "${target.chapter}" ditambahkan!`
          : `+5 poin belajar materi "${target.chapter}" (Poin tersimpan lokal)`
      )
    }
    void persistProgress(true)
  }, [ready, target, addPoints, isOnline, persistProgress])

  // Catatan pribadi: key lama `${courseId}::${chapter}` dipertahankan.
  useEffect(() => {
    if (!ready || !key) return
    let active = true
    setNoteReady(false)
    setNoteText("")
    setNoteSavedAt(null)
    setNoteError(null)
    void dbGetSafe<NoteRecord>("notes", key).then((result) => {
      if (!active) return
      if (result.ok) {
        setNoteText(result.value?.content ?? "")
        setNoteSavedAt(result.value?.updatedAt ?? null)
        setNoteError(null)
      } else {
        setNoteError(`Catatan tidak dapat dibaca: ${result.error}. Penyuntingan dinonaktifkan agar catatan lama tidak tertimpa.`)
      }
      setNoteReady(true)
    })
    return () => {
      active = false
    }
  }, [ready, key])

  const saveNote = async (value: string) => {
    if (noteError) return
    setNoteText(value)
    const seq = ++noteWriteSeq.current
    const result = await dbPutSafe<NoteRecord>("notes", {
      key,
      content: value,
      updatedAt: Date.now(),
    })
    if (seq !== noteWriteSeq.current) return
    if (result.ok) {
      setNoteSavedAt(Date.now())
      setNoteError(null)
    } else {
      setNoteSavedAt(null)
      setNoteError(`Catatan gagal disimpan: ${result.error}`)
    }
  }

  if (!ready) {
    return (
      <HubShell section={SECTION}>
        <p className="hub-lead">Memuat materi…</p>
      </HubShell>
    )
  }

  if (!context?.target || !target || !lesson || context.invalidQuery) {
    return (
      <HubShell section={SECTION}>
        <div style={{ maxWidth: 640 }}>
          <a className="detail-back" href="/materi">
            <ArrowLeft size={16} aria-hidden="true" /> Kembali ke daftar bab
          </a>
          <h1 style={{ marginTop: 16 }}>Bab tidak ditemukan</h1>
          <p className="hub-lead">Bab yang kamu buka tidak tersedia. Pilih bab dari daftar.</p>
        </div>
      </HubShell>
    )
  }

  const complete = async () => {
    const result = addPoints(15, awardedKey)
    if (result.added) {
      setPointNotice(
        isOnline
          ? `Bab "${chapter}" ditamatkan! +15 poin belajar ditambahkan.`
          : `Bab "${chapter}" ditamatkan! +15 poin (Poin tersimpan lokal)`
      )
    }
    const saved = await persistProgress(true)
    if (saved.ok) {
      setCompletedNotice("Materi ditandai selesai. Status bab diperbarui.")
      setStorageError(null)
    } else {
      setStorageError(`Status selesai gagal disimpan: ${saved.error}`)
      setCompletedNotice(null)
    }
  }

  const done = Boolean(awardedKey) && awardedKeys.includes(awardedKey)
  const renderedFormula = lesson.formula ? `\\(${lesson.formula}\\)` : null

  return (
    <HubShell section={SECTION}>
      <div className="reading-column">
        <div className="detail-topbar">
          <a className="detail-back" href={filters ? backHref(SECTION, filters) : "/materi"}>
            <ArrowLeft size={16} aria-hidden="true" /> Kembali ke daftar bab
          </a>
          <DownloadButton
            id={`materi:${courseId}:${chapter}`}
            title={`${target.courseName} - ${chapter}`}
            kind="materi"
            estimatedBytes={new Blob([JSON.stringify({ lesson, questions })]).size}
            textPayload={{ lesson, questions }}
          />
        </div>

        <span className="detail-meta">
          Materi · {target.courseName} · {target.isUtbk ? "UTBK–SNBT" : `Kelas ${target.level}`} ·{" "}
          {curriculum}
        </span>
        <h1>{chapter}</h1>
        <p className="lesson-paragraph">{lesson.objective}</p>

        <div className="concept-card">
          <span className="card-label">Inti materi</span>
          <p>{lesson.explanation}</p>
          <ul className="lesson-points">
            {lesson.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <div className="formula-box">
            <span>Contoh</span>
            <span>{lesson.example}</span>
          </div>
          {renderedFormula && (
            <div className="formula-box">
              <span>Notasi</span>
              <Latex>{renderedFormula}</Latex>
            </div>
          )}
        </div>

        {lesson.video && (
          <section className="lesson-video" aria-labelledby="lesson-video-title">
            <h2 id="lesson-video-title" className="lesson-video__heading">
              Video pembelajaran
            </h2>
            <div className="lesson-video__frame">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${lesson.video.youtubeId}`}
                title={lesson.video.title}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            <p className="lesson-video__title">{lesson.video.title}</p>
          </section>
        )}

        {lesson.tka && (
          <section className="lesson-tka" aria-labelledby="lesson-tka-title">
            <h2 id="lesson-tka-title" className="lesson-tka__heading">
              Materi TKA
            </h2>
            <div className="concept-card">
              <span className="card-label">{lesson.tka.title}</span>
              <p>
                <TkaText text={lesson.tka.summary} />
              </p>
              <ul className="lesson-points">
                {lesson.tka.points.map((point, index) => (
                  <li key={index}>
                    <TkaText text={point} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <div className="hub-note">
          <div className="hub-note__head">
            <span>Catatan pribadi (tersimpan lokal)</span>
            {noteSavedAt && (
              <span>
                Disimpan{" "}
                {new Date(noteSavedAt).toLocaleTimeString("id-ID", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
            )}
          </div>
          <textarea
            value={noteText}
            onChange={(event) => void saveNote(event.target.value)}
            rows={3}
            disabled={Boolean(noteError) || !noteReady}
            placeholder="Tulis ringkasan atau rumus penting untuk bab ini (tersimpan otomatis tanpa internet)..."
            className="hub-note__input"
          />
          {noteError && (
            <p className="storage-error" role="alert">
              {noteError}
            </p>
          )}
        </div>

        <div className="detail-actions">
          <button type="button" className="hub-button subtle" disabled={done} onClick={() => void complete()}>
            <Award size={16} />
            {done ? "Materi tamat (+15 poin)" : "Tamatkan materi (+15 poin)"}
          </button>
          <a className="hub-button subtle" href={detailHref("diktat", courseId, chapter)}>
            Buka diktat <ArrowRight size={16} />
          </a>
          <a className="hub-button" href={detailHref("bank-soal", courseId, chapter)}>
            Latihan bab <ArrowRight size={16} />
          </a>
        </div>

        {completedNotice && (
          <p className="hub-notice" role="status">
            {completedNotice}
          </p>
        )}
        {pointNotice && (
          <p className="hub-notice" role="status">
            {pointNotice}
          </p>
        )}
        {storageError && (
          <p className="storage-error" role="alert">
            {storageError}
          </p>
        )}

        <div className="source-note">
          Ringkasan ditulis ulang sebagai bahan belajar, bukan kutipan buku atau dokumen resmi.
          Cocokkan urutan topik dengan ATP sekolah. Rujukan:{" "}
          <a href={lesson.source.href} target="_blank" rel="noreferrer">
            {lesson.source.label}
          </a>{" "}
          ·{" "}
          <a href="https://buku.kemendikdasmen.go.id/katalog" target="_blank" rel="noreferrer">
            Katalog buku resmi SIBI
          </a>
          .
        </div>
      </div>
    </HubShell>
  )
}
