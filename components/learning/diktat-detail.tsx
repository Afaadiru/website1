"use client"

import { useEffect, useMemo, useState } from "react"
import { ArrowLeft, ArrowRight, Award, Play } from "lucide-react"
import { curricula } from "@/lib/catalog"
import { getLesson } from "@/lib/learning-content"
import { dbUpdateSafe, type ProgressRecord } from "@/lib/db"
import { useNetworkStatus } from "@/hooks/useNetworkStatus"
import { usePwaSettings } from "@/components/PwaProvider"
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

const SECTION: Section = "diktat"

export function DiktatDetail() {
  const { ready, context } = useDetailContext(SECTION)
  const { isOnline } = useNetworkStatus()
  const { dataSaver } = usePwaSettings()
  const { awardedKeys, addPoints } = useUserPoints()

  const target = context?.target ?? null
  const filters = context?.filters ?? null
  const curriculum = filters?.curriculum ?? curricula[0]
  const lesson = useMemo(
    () => (target ? getLesson(curriculum, target.courseId, target.chapter) : null),
    [target, curriculum]
  )

  const [pointNotice, setPointNotice] = useState<string | null>(null)
  const [storageError, setStorageError] = useState<string | null>(null)
  const [completedNotice, setCompletedNotice] = useState<string | null>(null)

  const courseId = target?.courseId ?? ""
  const chapter = target?.chapter ?? ""
  const key = courseId && chapter ? chapterKey(courseId, chapter) : ""
  const awardedKey = courseId && chapter ? `tamat:${courseId}:${chapter}` : ""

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
  }, [ready, target, addPoints, isOnline])

  if (!ready) {
    return (
      <HubShell section={SECTION}>
        <p className="hub-lead">Memuat diktat…</p>
      </HubShell>
    )
  }

  if (!context?.target || !target || !lesson || context.invalidQuery) {
    return (
      <HubShell section={SECTION}>
        <div style={{ maxWidth: 640 }}>
          <a className="detail-back" href="/diktat">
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
    const saved = await dbUpdateSafe<ProgressRecord>("progress", key, (current) => ({
      value: {
        key,
        courseId,
        chapter,
        curriculum,
        level: target.level,
        completed: true,
        lastQuestionIndex: current?.lastQuestionIndex ?? 0,
        updatedAt: Date.now(),
      },
    }))
    if (saved.ok) {
      setCompletedNotice("Materi ditandai selesai. Status bab diperbarui.")
      setStorageError(null)
    } else {
      setStorageError(`Status selesai gagal disimpan: ${saved.error}`)
      setCompletedNotice(null)
    }
  }

  const done = Boolean(awardedKey) && awardedKeys.includes(awardedKey)
  const videoDisabled = !isOnline || dataSaver
  const videoQuery = encodeURIComponent(
    `${chapter} ${target.courseName} ${target.isUtbk ? "UTBK SNBT" : `kelas ${target.level}`} pembelajaran`
  )

  return (
    <HubShell section={SECTION}>
      <div className="reading-column">
        <div className="detail-topbar">
          <a className="detail-back" href={filters ? backHref(SECTION, filters) : "/diktat"}>
            <ArrowLeft size={16} aria-hidden="true" /> Kembali ke daftar bab
          </a>
          <DownloadButton
            id={`diktat:${courseId}:${chapter}`}
            title={`Diktat ${target.courseName} - ${chapter}`}
            kind="diktat"
            estimatedBytes={new Blob([JSON.stringify(lesson)]).size}
            textPayload={lesson}
          />
        </div>

        <span className="detail-meta">
          Diktat · {target.courseName} · {target.isUtbk ? "UTBK–SNBT" : `Kelas ${target.level}`}
        </span>
        <h1>{chapter}</h1>
        <p className="lesson-paragraph">{lesson.objective}</p>

        <div className="diktat-list">
          {lesson.points.map((point, index) => (
            <article key={point}>
              <b>{String(index + 1).padStart(2, "0")}</b>
              <div>
                <h3>{["Konsep", "Cara memahami", "Periksa kembali"][index] ?? "Catatan"}</h3>
                <p>{point}</p>
              </div>
            </article>
          ))}
          <article>
            <b>↳</b>
            <div>
              <h3>Contoh</h3>
              <p>{lesson.example}</p>
            </div>
          </article>
        </div>

        {lesson.formula && (
          <div className="formula-box">
            <span>Rumus</span>
            <Latex>{`\\(${lesson.formula}\\)`}</Latex>
          </div>
        )}

        {videoDisabled ? (
          <div
            className="video-card opacity-60"
            title={
              !isOnline
                ? "Butuh internet untuk fitur ini"
                : "Mode Hemat Kuota aktif: streaming video dinonaktifkan"
            }
          >
            <span className="play-icon">
              <Play size={17} fill="currentColor" />
            </span>
            <span>
              <b>Video penjelasan di YouTube (butuh internet)</b>
              <small>
                {!isOnline
                  ? "Butuh internet untuk fitur ini; gunakan materi & diktat offline."
                  : "Mode Hemat Kuota aktif. Matikan Hemat Kuota di banner atas untuk membuka video."}
              </small>
            </span>
          </div>
        ) : (
          <a
            className="video-card"
            href={`https://www.youtube.com/results?search_query=${videoQuery}`}
            target="_blank"
            rel="noreferrer"
          >
            <span className="play-icon">
              <Play size={17} fill="currentColor" />
            </span>
            <span>
              <b>Video penjelasan di YouTube</b>
              <small>
                Kata kunci pencarian: {chapter} · {target.courseName} ·{" "}
                {target.isUtbk ? "UTBK–SNBT" : `Kelas ${target.level}`}
              </small>
            </span>
            <ArrowRight size={17} />
          </a>
        )}

        <div className="detail-actions">
          <button type="button" className="hub-button subtle" disabled={done} onClick={() => void complete()}>
            <Award size={16} />
            {done ? "Materi tamat (+15 poin)" : "Tamatkan materi (+15 poin)"}
          </button>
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
