"use client"

import { useMemo, useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { isHomePath } from "@/lib/nav"
import { BookOpen, FileText, GraduationCap, Trophy, Clock3, ArrowLeft, ArrowRight, Play, CheckCircle2, Award } from "lucide-react"
import { chaptersFor, courses, curricula, levels, makeQuestions } from "@/lib/catalog"
import { getLesson } from "@/lib/learning-content"
import { dbGet, dbGetAll, dbPut, type LocalAttemptRecord, type NoteRecord, type ProgressRecord } from "@/lib/db"
import { enqueueOutbox, flushOutbox } from "@/lib/sync-queue"
import { useNetworkStatus } from "@/hooks/useNetworkStatus"
import { useUserPoints } from "@/hooks/useUserPoints"
import { usePwaSettings } from "@/components/PwaProvider"
import { DownloadButton } from "@/components/DownloadButton"
import { SyncStatus } from "@/components/SyncStatus"
import { UserMenu } from "@/components/UserMenu"
import katex from "katex"

type Section = "materi" | "diktat" | "bank-soal" | "tryout" | "ranking"
const links = [
  { href: "/materi", label: "Materi", icon: BookOpen },
  { href: "/diktat", label: "Diktat", icon: FileText },
  { href: "/bank-soal", label: "Bank soal", icon: GraduationCap },
  { href: "/tryout", label: "Tryout", icon: Clock3 },
  { href: "/ranking", label: "Peringkat", icon: Trophy },
]

function Latex({ children }: { children: string }) {
  const parts = children.split(/\\\((.*?)\\\)/g)
  return (
    <span className="latex-copy">
      {parts.map((part, i) =>
        i % 2 ? (
          <span
            key={i}
            dangerouslySetInnerHTML={{
              __html: katex.renderToString(part, { throwOnError: false, output: "htmlAndMathml" }),
            }}
          />
        ) : (
          part
        )
      )}
    </span>
  )
}

function calculateAccuracyPoints(correct: number, total: number, mode: "bank-soal" | "tryout") {
  const wrong = Math.max(0, total - correct)
  const earned = mode === "tryout" ? 10 + correct * 3 : 5 + correct * 2
  return { correct, wrong, earned }
}

export default function LearningHub({ section }: { section: Section }) {
  const isHomePage = isHomePath(usePathname())
  const { isOnline } = useNetworkStatus()
  const { dataSaver } = usePwaSettings()
  const { points, pendingPoints, isStoredLocallyOnly, awardedKeys, addPoints, isAuthenticated, currentName } = useUserPoints()
  const [pointNotice, setPointNotice] = useState<string | null>(null)
  const [quizSummary, setQuizSummary] = useState<{ correct: number; wrong: number; earned: number } | null>(null)

  // State untuk Tab Peringkat
  const [rankingTab, setRankingTab] = useState<"keseluruhan" | "tryout">("keseluruhan")
  const [selectedTryout, setSelectedTryout] = useState("utbk-1")

  const [curriculum, setCurriculum] = useState<string>(curricula[0])
  const [level, setLevel] = useState<string>("X")
  const [courseId, setCourseId] = useState("mtk")
  const [chapterIndex, setChapterIndex] = useState(0)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [checked, setChecked] = useState(false)
  const [seconds, setSeconds] = useState(section === "tryout" ? 30 * 60 : 0)
  const [started, setStarted] = useState(section !== "tryout")
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [attemptStatus, setAttemptStatus] = useState("")
  const [ranking, setRanking] = useState<{ id: string; name: string; points: number; isCurrentUser: boolean }[]>([])
  const [rankingReady, setRankingReady] = useState(false)
  const [rankingError, setRankingError] = useState<string | null>(null)
  const [localAttempts, setLocalAttempts] = useState<LocalAttemptRecord[]>([])
  const [noteText, setNoteText] = useState("")
  const [noteSavedAt, setNoteSavedAt] = useState<number | null>(null)
  const [completedChapters, setCompletedChapters] = useState<Record<string, boolean>>({})

  const course = courses.find((item) => item.id === courseId) ?? courses[0]
  const chapterList = chaptersFor(courseId, level)
  const chapter = chapterList[chapterIndex] ?? chapterList[0]
  const lesson = getLesson(curriculum, courseId, chapter)
  const isUtbk = ["pu", "ppu", "pbm", "pk", "lit-id", "lit-en", "pm"].includes(courseId)
  const renderedFormula = lesson.formula ? `\\(${lesson.formula}\\)` : null
  const questions = useMemo(() => makeQuestions(courseId, chapter), [courseId, chapter])
  const question = questions[questionIndex]
  const chapterKey = `${courseId}::${chapter}`

  useEffect(() => {
    let active = true
    void dbGet<NoteRecord>("notes", chapterKey).then((rec) => {
      if (active) {
        setNoteText(rec?.content ?? "")
        setNoteSavedAt(rec?.updatedAt ?? null)
      }
    })
    void dbGet<ProgressRecord>("progress", chapterKey).then((prog) => {
      if (active && prog && (section === "bank-soal" || section === "materi")) {
        setQuestionIndex(Math.min(questions.length - 1, prog.lastQuestionIndex || 0))
      }
    })
    return () => {
      active = false
    }
  }, [chapterKey, questions.length, section])

  useEffect(() => {
    void dbGetAll<ProgressRecord>("progress").then((all) => {
      const map: Record<string, boolean> = {}
      for (const item of all) {
        if (item.completed) map[item.key] = true
      }
      setCompletedChapters(map)
    })
  }, [])

  useEffect(() => {
    if (section !== "materi" && section !== "diktat") return
    const res = addPoints(5, `belajar:${courseId}:${chapter}`)
    if (res.added) {
      setPointNotice(
        isOnline
          ? `+5 poin belajar materi "${chapter}" ditambahkan!`
          : `+5 poin belajar materi "${chapter}" (Poin tersimpan lokal)`
      )
    }
  }, [section, courseId, chapter, addPoints, isOnline])

  useEffect(() => {
    if (section !== "materi" && section !== "bank-soal") return
    const timer = window.setTimeout(() => {
      void dbPut<ProgressRecord>("progress", {
        key: chapterKey,
        courseId,
        chapter,
        curriculum,
        level,
        completed: section === "materi" || completedChapters[chapterKey] || false,
        lastQuestionIndex: questionIndex,
        updatedAt: Date.now(),
      })
    }, 300)
    return () => window.clearTimeout(timer)
  }, [chapterKey, courseId, chapter, curriculum, level, questionIndex, section, completedChapters])

  useEffect(() => {
    if (section !== "tryout" || !started || seconds <= 0) return
    const timer = window.setInterval(() => setSeconds((value) => Math.max(0, value - 1)), 1000)
    return () => window.clearInterval(timer)
  }, [section, started, seconds])

  useEffect(() => {
    if (section !== "ranking") return
    void dbGetAll<LocalAttemptRecord>("attempts").then((items) => {
      setLocalAttempts(items.sort((a, b) => b.createdAt - a.createdAt))
    })
    if (!isOnline) {
      setRankingReady(false)
      setRankingError(null)
      return
    }

    // Polling real-time: perbarui peringkat setiap 15 detik selama halaman terbuka.
    let active = true
    const loadRanking = () => {
      if (typeof document !== "undefined" && document.visibilityState === "hidden") return
      fetch("/api/leaderboard", { cache: "no-store" })
        .then(async (r) => {
          const data = (await r.json().catch(() => ({}))) as {
            configured?: boolean
            ready?: boolean
            error?: string
            entries?: { id: string; name: string; points: number; isCurrentUser: boolean }[]
          }
          if (!active) return
          setRanking(data.entries ?? [])
          // `ready` membedakan "server tersambung tapi kosong" dari "server gagal".
          setRankingReady(Boolean(data.ready ?? data.configured))
          setRankingError(data.error ?? (r.ok ? null : `Peringkat belum tersedia (HTTP ${r.status}).`))
        })
        .catch(() => {
          if (!active) return
          setRankingReady(false)
          setRankingError("Tidak dapat menghubungi server peringkat.")
        })
    }

    loadRanking()
    const timer = window.setInterval(loadRanking, 15000)
    const onVisibility = () => {
      if (document.visibilityState === "visible") loadRanking()
    }
    document.addEventListener("visibilitychange", onVisibility)

    return () => {
      active = false
      window.clearInterval(timer)
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [section, isOnline, points])

  const finishTryout = async () => {
    const score = questions.reduce((sum, item, i) => sum + (answers[i] === item.answer ? 1 : 0), 0)
    const durationSec = 1800 - seconds
    const attemptId = `att_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`
    const sectionLabel = `${course.name} · ${chapter}`

    setChecked(true)
    setStarted(false)

    const localRecord: LocalAttemptRecord = {
      id: attemptId,
      section: sectionLabel,
      courseId,
      chapter,
      score,
      total: questions.length,
      durationSec,
      answers,
      synced: false,
      createdAt: Date.now(),
    }
    await dbPut("attempts", localRecord)
    await dbPut<ProgressRecord>("progress", {
      key: chapterKey,
      courseId,
      chapter,
      curriculum,
      level,
      completed: true,
      lastQuestionIndex: questionIndex,
      updatedAt: Date.now(),
    })
    setCompletedChapters((prev) => ({ ...prev, [chapterKey]: true }))

    const { wrong, earned } = calculateAccuracyPoints(score, questions.length, "tryout")
    const ptsResult = addPoints(earned, `tryout:${courseId}:${chapter}:${attemptId}`)
    if (ptsResult.added) {
      setPointNotice(
        isOnline
          ? `Tryout selesai! Benar ${score}/${questions.length} (Salah ${wrong}) → +${earned} poin belajar!`
          : `Tryout selesai! Benar ${score}/${questions.length} (Salah ${wrong}) → +${earned} poin (Poin tersimpan lokal)`
      )
    }

    const payload = JSON.stringify({ score, durationSec, section: sectionLabel })
    await enqueueOutbox({
      url: "/api/attempts",
      method: "POST",
      body: payload,
      attemptId,
    })

    if (!isOnline) {
      setAttemptStatus(`Skor ${score}/20 (Salah ${wrong}, +${earned} poin) tersimpan lokal. Akan otomatis dikirim saat online.`)
      return
    }

    setAttemptStatus("Menyimpan hasil tryout ke server…")
    const result = await flushOutbox()
    if (result.synced > 0) {
      setAttemptStatus(`Hasil tersimpan & tersinkron: ${score}/20 (Salah ${wrong}) · +${earned} poin!`)
    } else {
      setAttemptStatus(`Skor ${score}/20 (Salah ${wrong}, +${earned} poin) tersimpan lokal (menunggu sinkronisasi server).`)
    }
  }

  useEffect(() => {
    if (section === "tryout" && started && seconds === 0) void finishTryout()
  }, [section, started, seconds])

  const saveNote = (value: string) => {
    setNoteText(value)
    const now = Date.now()
    setNoteSavedAt(now)
    void dbPut<NoteRecord>("notes", { key: chapterKey, content: value, updatedAt: now })
  }

  const changeChapter = (index: number) => {
    setChapterIndex(index)
    setQuestionIndex(0)
    setSelected(null)
    setChecked(false)
    setAnswers({})
    setQuizSummary(null)
  }
  const changeCourse = (id: string) => {
    setCourseId(id)
    setChapterIndex(0)
    setQuestionIndex(0)
    setSelected(null)
    setChecked(false)
    setAnswers({})
    setQuizSummary(null)
  }
  const choose = (index: number) => {
    setSelected(index)
    setAnswers((old) => ({ ...old, [questionIndex]: index }))
    setChecked(section !== "tryout")
  }
  const move = (by: number) => {
    const next = Math.max(0, Math.min(questions.length - 1, questionIndex + by))
    setQuestionIndex(next)
    setSelected(answers[next] ?? null)
    setChecked(false)
  }

  const leaderboardEntries = useMemo(() => {
    if (!isAuthenticated) return []
    const entries: { id: string; name: string; points: number; isCurrentUser: boolean }[] = [
      {
        id: "current-user",
        name: currentName,
        points,
        isCurrentUser: true,
      },
    ]

    if (rankingReady) {
      for (const item of ranking) {
        // Baris user sendiri diganti versi lokal agar poin terbaru langsung terlihat.
        if (item.isCurrentUser || item.name === currentName) continue
        entries.push({
          id: item.id,
          name: item.name,
          points: item.points,
          isCurrentUser: false,
        })
      }
    }

    return entries.sort((a, b) => b.points - a.points)
  }, [points, ranking, rankingReady, isAuthenticated, currentName])

  const timer = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`
  const title = {
    materi: "Materi belajar",
    diktat: "Diktat ringkas",
    "bank-soal": "Bank soal per bab",
    tryout: "Tryout bertimer",
    ranking: "Peringkat peserta",
  }[section]

  return (
    <div className="hub-shell">
      <header className="hub-nav">
        <Link href="/" className="hub-brand" aria-label="Triks, beranda">
          <span className="mark" data-mark="stack" aria-hidden="true" />
          Triks
        </Link>
        <nav aria-label="Navigasi utama">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={href === `/${section}` ? "active" : ""}
              aria-current={href === `/${section}` ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="hub-nav-actions">
          <SyncStatus />
          <UserMenu />
          {isHomePage && (
            <Link
              href="/materi"
              className="hub-start"
              onClick={() => {
                const res = addPoints(5, `belajar:${courseId}:${chapter}`)
                if (res.added) {
                  setPointNotice(isOnline ? "+5 poin belajar!" : "+5 poin (Poin tersimpan lokal)")
                }
              }}
            >
              Mulai belajar <ArrowRight size={16} />
            </Link>
          )}
        </div>
      </header>

      <main className="hub-main">
        <div className="hub-eyebrow">
          RUANG BELAJAR <span>·</span> {isUtbk ? "PERSIAPAN UTBK-SNBT" : `KELAS ${level}`}
        </div>
        <h1>{title}</h1>
        <p className="hub-lead">
          {section === "ranking" 
            ? "Poin dikumpulkan dari materi tamat, latihan, dan tryout."
            : "Pilih kurikulum, kelas, pelajaran, dan bab untuk mulai belajar."}
        </p>

        {/* Filter disembunyikan jika di halaman ranking */}
        {section !== "ranking" && (
          <div className={`hub-filters ${isUtbk ? "utbk-filters" : ""}`}>
            <label>
              Kurikulum
              <select value={curriculum} onChange={(e) => setCurriculum(e.target.value)}>
                {curricula.map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>
            {!isUtbk && (
              <label>
                Kelas
                <select
                  value={level}
                  onChange={(e) => {
                    setLevel(e.target.value)
                    changeChapter(0)
                  }}
                >
                  {levels.map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </label>
            )}
            <label>
              Pelajaran
              <select value={courseId} onChange={(e) => changeCourse(e.target.value)}>
                {courses.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Bab
              <select value={chapterIndex} onChange={(e) => changeChapter(Number(e.target.value))}>
                {chapterList.map((v, i) => (
                  <option key={v} value={i}>
                    Bab {i + 1} · {v}
                  </option>
                ))}
              </select>
            </label>
          </div>
        )}

        <div className={section === "ranking" ? "hub-layout ranking-layout" : "hub-layout"}>
          {/* Sidebar disembunyikan jika di halaman ranking agar tabel lebih luas */}
          {section !== "ranking" && (
            <aside className="hub-outline">
              <span className="outline-label">DAFTAR BAB</span>
              {chapterList.map((item, i) => {
                const done = completedChapters[`${courseId}::${item}`]
                return (
                  <button
                    key={item}
                    onClick={() => changeChapter(i)}
                    className={chapterIndex === i ? "selected" : ""}
                  >
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    {item}
                    {done && <CheckCircle2 size={14} className="ml-auto shrink-0 text-emerald-400" aria-label="Sudah dipelajari" />}
                  </button>
                )
              })}
              <p className="curriculum-note">
                {isUtbk
                  ? "Topik persiapan mengikuti subtes UTBK-SNBT; lihat kerangka resmi untuk cakupan terbaru."
                  : "Capaian Kurikulum Merdeka ditetapkan per fase. Urutan dan kedalaman topik dapat berbeda mengikuti ATP sekolah."}
              </p>
            </aside>
          )}

          <section
            className="hub-content"
            style={section === "ranking" ? { gridColumn: "1 / -1" } : undefined}
          >
            {section === "materi" && (
              <>
                <div className="content-meta">
                  {curriculum} <i>·</i> {isUtbk ? "UTBK-SNBT" : `Kelas ${level}`} <i>·</i> {course.name}
                </div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="m-0">{chapter}</h2>
                  <DownloadButton
                    id={`materi:${courseId}:${chapter}`}
                    title={`${course.name} - ${chapter}`}
                    kind="materi"
                    estimatedBytes={new Blob([JSON.stringify({ lesson, questions })]).size}
                    textPayload={{ lesson, questions }}
                  />
                </div>
                <p className="lesson-paragraph">{lesson.objective}</p>
                <div className="concept-card">
                  <span className="card-label">INTI MATERI</span>
                  <p>{lesson.explanation}</p>
                  <ul className="lesson-points">
                    {lesson.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <div className="formula-box">
                    <span>CONTOH</span>
                    <span>{lesson.example}</span>
                  </div>
                  {renderedFormula && (
                    <div className="formula-box">
                      <span>NOTASI</span>
                      <Latex>{renderedFormula}</Latex>
                    </div>
                  )}
                </div>

                <div className="mt-4 rounded-xl border border-slate-700/70 bg-slate-900/50 p-3">
                  <div className="mb-1.5 flex items-center justify-between text-xs text-slate-300">
                    <span className="font-semibold">Catatan Pribadi (Tersimpan Lokal)</span>
                    {noteSavedAt && (
                      <span className="text-slate-400">
                        Disimpan {new Date(noteSavedAt).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })}
                      </span>
                    )}
                  </div>
                  <textarea
                    value={noteText}
                    onChange={(e) => saveNote(e.target.value)}
                    rows={3}
                    placeholder="Tulis ringkasan atau rumus penting untuk bab ini (tersimpan otomatis tanpa internet)..."
                    className="w-full rounded-lg border border-slate-700 bg-slate-950/70 p-2 text-sm text-slate-100 placeholder:text-slate-500"
                  />
                </div>

                <div className="hub-actions">
                  <button
                    type="button"
                    className="hub-button subtle"
                    disabled={awardedKeys.includes(`tamat:${courseId}:${chapter}`)}
                    onClick={() => {
                      const res = addPoints(15, `tamat:${courseId}:${chapter}`)
                      if (res.added) {
                        setCompletedChapters((prev) => ({ ...prev, [chapterKey]: true }))
                        setPointNotice(
                          isOnline
                            ? `Bab "${chapter}" ditamatkan! +15 poin belajar ditambahkan.`
                            : `Bab "${chapter}" ditamatkan! +15 poin (Poin tersimpan lokal)`
                        )
                      }
                    }}
                  >
                    <Award size={16} />
                    {awardedKeys.includes(`tamat:${courseId}:${chapter}`) ? "Materi tamat (+15 poin)" : "Tamatkan materi (+15 poin)"}
                  </button>
                  <Link href="/diktat" className="hub-button subtle">
                    Buka diktat <ArrowRight size={16} />
                  </Link>
                  <Link href="/bank-soal" className="hub-button">
                    Latihan bab <ArrowRight size={16} />
                  </Link>
                </div>
                {pointNotice && (
                  <p className="mt-2 text-xs font-medium text-emerald-300" role="status">
                    {pointNotice}
                  </p>
                )}
              </>
            )}

            {section === "diktat" && (
              <>
                <div className="content-meta">
                  CATATAN BELAJAR <i>·</i> {course.name}
                </div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="m-0">{chapter}</h2>
                  <DownloadButton
                    id={`diktat:${courseId}:${chapter}`}
                    title={`Diktat ${course.name} - ${chapter}`}
                    kind="diktat"
                    estimatedBytes={new Blob([JSON.stringify(lesson)]).size}
                    textPayload={lesson}
                  />
                </div>
                <p className="lesson-paragraph">{lesson.objective}</p>
                <div className="diktat-list">
                  {lesson.points.map((point, i) => (
                    <article key={point}>
                      <b>{String(i + 1).padStart(2, "0")}</b>
                      <div>
                        <h3>{["Konsep", "Cara memahami", "Periksa kembali"][i]}</h3>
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
                {renderedFormula && (
                  <div className="formula-box">
                    <span>RUMUS</span>
                    <Latex>{renderedFormula}</Latex>
                  </div>
                )}

                {!isOnline || dataSaver ? (
                  <div
                    className="video-card opacity-60"
                    title={!isOnline ? "Butuh internet untuk fitur ini" : "Mode Hemat Kuota aktif: streaming video dinonaktifkan"}
                  >
                    <span className="play-icon">
                      <Play size={17} fill="currentColor" />
                    </span>
                    <span>
                      <b>Video penjelasan di YouTube (Butuh internet)</b>
                      <small>
                        {!isOnline
                          ? "Butuh internet untuk fitur ini — gunakan materi & diktat offline."
                          : "Mode Hemat Kuota aktif. Matikan Hemat Kuota di banner atas untuk membuka video."}
                      </small>
                    </span>
                  </div>
                ) : (
                  <a
                    className="video-card"
                    href={`https://www.youtube.com/results?search_query=${encodeURIComponent(
                      `${chapter} ${course.name} ${isUtbk ? "UTBK SNBT" : `kelas ${level}`} pembelajaran`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span className="play-icon">
                      <Play size={17} fill="currentColor" />
                    </span>
                    <span>
                      <b>Video penjelasan di YouTube</b>
                      <small>
                        Kata kunci pencarian: {chapter} · {course.name} · {isUtbk ? "UTBK-SNBT" : `kelas ${level}`}
                      </small>
                    </span>
                    <ArrowRight size={17} />
                  </a>
                )}

                <div className="hub-actions mt-4">
                  <button
                    type="button"
                    className="hub-button subtle"
                    disabled={awardedKeys.includes(`tamat:${courseId}:${chapter}`)}
                    onClick={() => {
                      const res = addPoints(15, `tamat:${courseId}:${chapter}`)
                      if (res.added) {
                        setCompletedChapters((prev) => ({ ...prev, [chapterKey]: true }))
                        setPointNotice(
                          isOnline
                            ? `Bab "${chapter}" ditamatkan! +15 poin belajar ditambahkan.`
                            : `Bab "${chapter}" ditamatkan! +15 poin (Poin tersimpan lokal)`
                        )
                      }
                    }}
                  >
                    <Award size={16} />
                    {awardedKeys.includes(`tamat:${courseId}:${chapter}`) ? "Materi tamat (+15 poin)" : "Tamatkan materi (+15 poin)"}
                  </button>
                  <Link href="/bank-soal" className="hub-button">
                    Latihan bab <ArrowRight size={16} />
                  </Link>
                </div>
                {pointNotice && (
                  <p className="mt-2 text-xs font-medium text-emerald-300" role="status">
                    {pointNotice}
                  </p>
                )}
              </>
            )}

            {(section === "bank-soal" || section === "tryout") && (
              <>
                <div className="question-top">
                  <div>
                    <div className="content-meta">
                      {section === "tryout" ? "SIMULASI · 20 SOAL" : "LATIHAN BAB · 20 SOAL"} <i>·</i> SOAL {questionIndex + 1} / 20
                    </div>
                    <h2>{chapter}</h2>
                  </div>
                  {section === "tryout" && (
                    <div className={`timer-display ${seconds < 60 ? "urgent" : ""}`}>
                      <Clock3 size={16} />
                      {timer}
                    </div>
                  )}
                </div>

                {section === "tryout" && !started ? (
                  <div className="start-panel">
                    <Clock3 size={24} />
                    <h3>{attemptStatus ? "Tryout selesai" : "Tryout latihan per bab"}</h3>
                    <p>{attemptStatus || "20 soal · 30 menit · jawaban disimpan lokal dulu agar aman saat sinyal putus."}</p>
                    {!attemptStatus && (
                      <button
                        className="hub-button"
                        onClick={() => {
                          setAnswers({})
                          setQuestionIndex(0)
                          setSeconds(1800)
                          setStarted(true)
                          setSelected(null)
                        }}
                      >
                        Mulai tryout <ArrowRight size={16} />
                      </button>
                    )}
                  </div>
                ) : (
                  <>
                    <div className="single-question">
                      <div className="question-number">SOAL {String(questionIndex + 1).padStart(2, "0")}</div>
                      <p className="question-prompt">
                        <Latex>{question.prompt}</Latex>
                      </p>
                      <div className="choices">
                        {question.options.map((option, i) => (
                          <button
                            key={i}
                            onClick={() => choose(i)}
                            className={`${selected === i ? "picked" : ""} ${checked && i === question.answer ? "right" : ""}`}
                          >
                            <span>{String.fromCharCode(65 + i)}</span>
                            <Latex>{option}</Latex>
                            {checked && i === question.answer && <CheckCircle2 size={16} />}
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
                    <div className="question-footer">
                      <button className="hub-button subtle" onClick={() => move(-1)} disabled={questionIndex === 0}>
                        <ArrowLeft size={16} /> Sebelumnya
                      </button>
                      <div
                        className="question-progress"
                        role="progressbar"
                        aria-label="Progres soal"
                        aria-valuemin={1}
                        aria-valuemax={questions.length}
                        aria-valuenow={questionIndex + 1}
                      >
                        <span>
                          Soal {questionIndex + 1} dari {questions.length}
                        </span>
                        <i>
                          <b style={{ transform: `scaleX(${(questionIndex + 1) / questions.length})` }} />
                        </i>
                      </div>
                      {questionIndex < 19 ? (
                        <button className="hub-button" onClick={() => move(1)}>
                          Berikutnya <ArrowRight size={16} />
                        </button>
                      ) : (
                        <button
                          className="hub-button"
                          disabled={section === "bank-soal" && quizSummary !== null}
                          onClick={
                            section === "tryout"
                              ? finishTryout
                              : () => {
                                  if (quizSummary) return
                                  setChecked(true)
                                  const correct = questions.reduce(
                                    (sum, item, idx) => sum + (answers[idx] === item.answer ? 1 : 0),
                                    0
                                  )
                                  const { wrong, earned } = calculateAccuracyPoints(
                                    correct,
                                    questions.length,
                                    "bank-soal"
                                  )
                                  setQuizSummary({ correct, wrong, earned })
                                  const sessionKey = `quiz:${courseId}:${chapter}:${Date.now()}`
                                  addPoints(earned, sessionKey)
                                  setPointNotice(
                                    isOnline
                                      ? `Latihan selesai! Benar ${correct}/${questions.length} (Salah ${wrong}) → +${earned} poin belajar!`
                                      : `Latihan selesai! Benar ${correct}/${questions.length} (Salah ${wrong}) → +${earned} poin (Poin tersimpan lokal)`
                                  )
                                }
                          }
                        >
                          Selesai <CheckCircle2 size={16} />
                        </button>
                      )}
                    </div>
                    {section === "bank-soal" && quizSummary && (
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-700/60 bg-emerald-950/50 p-3 text-xs text-emerald-200">
                        <span>
                          Benar <b>{quizSummary.correct}/{questions.length}</b> · Salah <b>{quizSummary.wrong}</b> →{" "}
                          <b>+{quizSummary.earned} poin belajar</b> (semakin sedikit salahnya, semakin besar poinnya)
                        </span>
                        <button
                          type="button"
                          className="hub-button subtle"
                          onClick={() => {
                            setAnswers({})
                            setQuestionIndex(0)
                            setSelected(null)
                            setChecked(false)
                            setQuizSummary(null)
                          }}
                        >
                          Ulangi latihan
                        </button>
                      </div>
                    )}
                    {pointNotice && (
                      <p className="mt-2 text-xs font-medium text-emerald-300" role="status">
                        {pointNotice}
                      </p>
                    )}
                  </>
                )}
              </>
            )}

            {section === "ranking" && (
              <>
                <div className="content-meta">
                  PAPAN PERINGKAT <i>·</i> POIN BELAJAR
                </div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="m-0">Belajar konsisten, maju bersama.</h2>
                  {isAuthenticated && (
                    <div className="inline-flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-md border border-emerald-700/60 bg-emerald-950/60 px-2.5 py-1 text-xs font-semibold text-emerald-300">
                        <Award size={14} aria-hidden="true" />
                        Poin kamu: {points}
                      </span>
                      {isStoredLocallyOnly && (
                        <span className="rounded-md border border-amber-600/60 bg-amber-950/60 px-2 py-1 text-xs font-medium text-amber-200">
                          Poin tersimpan lokal{pendingPoints > 0 ? ` (+${pendingPoints})` : ""}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* TABS NAVIGATION */}
                <div className="mb-6 flex gap-4 border-b border-slate-700/70">
                  <button
                    onClick={() => setRankingTab("keseluruhan")}
                    className={`pb-2 text-sm font-semibold transition-colors ${
                      rankingTab === "keseluruhan"
                        ? "border-b-2 border-emerald-500 text-emerald-400"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    Peringkat Keseluruhan
                  </button>
                  <button
                    onClick={() => setRankingTab("tryout")}
                    className={`pb-2 text-sm font-semibold transition-colors ${
                      rankingTab === "tryout"
                        ? "border-b-2 border-emerald-500 text-emerald-400"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    Peringkat Tryout
                  </button>
                </div>

                {!isAuthenticated ? (
                  <div className="empty-ranking">
                    <Trophy size={24} />
                    <b>Silakan masuk untuk melihat peringkat</b>
                    <span>Masuk dengan akun Google atau nama pengguna untuk melihat posisi poin belajarmu di papan peringkat.</span>
                    <Link
                      href="/masuk"
                      className="hub-button"
                      title={!isOnline ? "Butuh internet untuk fitur ini" : undefined}
                    >
                      Masuk sekarang <ArrowRight size={16} />
                    </Link>
                  </div>
                ) : (
                  <>
                    {rankingError && (
                      <div
                        role="status"
                        className="mb-4 rounded-lg border border-amber-600/60 bg-amber-950/50 px-3 py-2 text-xs text-amber-200"
                      >
                        {rankingError} Nama peserta lain baru akan tampil setelah basis data tersambung.
                      </div>
                    )}

                    {/* KONTEN TAB 1: KESELURUHAN */}
                    {rankingTab === "keseluruhan" && (
                      <div className="ranking-table mb-6">
                        <div className="ranking-head">
                          <span>POSISI</span>
                          <span>NAMA PELAJAR</span>
                          <span>POIN</span>
                        </div>
                        {leaderboardEntries.map((entry, i) => (
                          <div
                            className={`ranking-row ${
                              entry.isCurrentUser
                                ? "!border-emerald-500/70 !bg-emerald-950/60 text-emerald-100"
                                : ""
                            }`}
                            key={entry.id}
                          >
                            <span>{String(i + 1).padStart(2, "0")}</span>
                            <b className="flex items-center gap-2">
                              <span>{entry.name}</span>
                              {entry.isCurrentUser && (
                                <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-bold uppercase text-emerald-300">
                                  Kamu
                                </span>
                              )}
                            </b>
                            <strong>{entry.points} pts</strong>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* KONTEN TAB 2: TRYOUT */}
                    {rankingTab === "tryout" && (
                      <div className="mb-6">
                        <div className="mb-4">
                          <label className="mb-2 block text-sm font-medium text-slate-300">Pilih Tryout</label>
                          <select
                            value={selectedTryout}
                            onChange={(e) => setSelectedTryout(e.target.value)}
                            className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 md:w-1/2"
                          >
                            <option value="utbk-1">Tryout UTBK 1</option>
                            <option value="uts-1">Tryout Tengah Semester</option>
                          </select>
                        </div>
                        <div className="empty-ranking border border-dashed border-slate-700 bg-transparent p-8">
                          <Trophy size={24} className="text-slate-500" />
                          <b>Belum ada data peserta untuk tryout ini.</b>
                        </div>
                      </div>
                    )}

                    {localAttempts.length > 0 && (
                      <div className="mt-8 mb-6">
                        <h3 className="mb-2 text-sm font-semibold text-slate-200">Riwayat Tryout Lokal (Tersedia Offline)</h3>
                        <div className="ranking-table">
                          <div className="ranking-head">
                            <span>BAB</span>
                            <span>STATUS SYNC</span>
                            <span>NILAI</span>
                          </div>
                          {localAttempts.map((att) => (
                            <div className="ranking-row" key={att.id}>
                              <span className="truncate">{att.section}</span>
                              <b>{att.synced ? "✓ Tersinkron" : "⏳ Tersimpan lokal"}</b>
                              <strong>
                                {att.score}/{att.total}
                              </strong>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </>
            )}

            <div className="source-note">
              Ringkasan ditulis ulang sebagai bahan belajar, bukan kutipan buku atau dokumen resmi. Cocokkan urutan topik dengan ATP sekolah. Rujukan:{" "}
              <a href={lesson.source.href} target="_blank" rel="noreferrer">
                {lesson.source.label}
              </a>{" "}
              ·{" "}
              <a href="https://buku.kemendikdasmen.go.id/katalog" target="_blank" rel="noreferrer">
                Katalog buku resmi SIBI
              </a>
              .
            </div>
          </section>
        </div>
      </main>

      <footer className="hub-footer">
        <div className="hub-footer-inner">
          <div>
            <Link href="/" className="hub-brand">
              <span className="mark" data-mark="stack" aria-hidden="true" />
              Triks
            </Link>
            <p>Belajar satu bab. Pahami sampai tuntas.</p>
          </div>
          <nav aria-label="Navigasi footer">
            {links.map(({ href, label }) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </nav>
          <div className="hub-footer-legal">
            <span>© 2026 Triks</span>
            <span>Platform persiapan ujian SMA</span>
          </div>
        </div>
      </footer>
    </div>
  )
}