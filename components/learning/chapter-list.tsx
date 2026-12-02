"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import { ArrowRight, CheckCircle2, Circle } from "lucide-react"
import { chaptersFor, courses } from "@/lib/catalog"
import { dbGetAllSafe, type ProgressRecord } from "@/lib/db"
import {
  SECTION_COPY,
  TRYOUT_CHAPTERS,
  curriculumNote,
  defaultFilters,
  detailHref,
  filtersToSearch,
  isUtbkCourse,
  levelFromValue,
  parseListFilters,
  saveLastFilters,
  type Filters,
  type Section,
} from "@/lib/learning-routes"
import { curricula, levels } from "@/lib/catalog"

export function ChapterList({
  section,
  initialFilters,
  courseIds,
  showHeader = true,
  showCourseSelect = true,
}: {
  section: Section
  initialFilters: Filters
  courseIds?: readonly string[]
  showHeader?: boolean
  showCourseSelect?: boolean
}) {
  const copy = SECTION_COPY[section]
  const allowedCourses = courseIds ? courses.filter((course) => courseIds.includes(course.id)) : courses
  const [filters, setFilters] = useState<Filters>(initialFilters)
  const [progress, setProgress] = useState<Record<string, boolean>>({})
  const [progressReady, setProgressReady] = useState(false)
  const [storageError, setStorageError] = useState<string | null>(null)

  const applyFilters = useCallback(
    (next: Filters, syncUrl: boolean, persist = true) => {
      setFilters(next)
      if (persist) saveLastFilters(section, next)
      if (syncUrl && typeof window !== "undefined") {
        window.history.replaceState(lineState(), "", `/${section}${filtersToSearch(next)}`)
      }
    },
    [section]
  )

  useEffect(() => {
    if (typeof window === "undefined") return
    const fromWindow = parseListFilters(window.location.search)
    // Daftar yang dibatasi (mis. grup UTBK/TKA) mengabaikan mapel milik grup lain.
    const fallbackId = courseIds?.[0]
    const next =
      courseIds && fallbackId && !courseIds.includes(fromWindow.courseId)
        ? {
            ...fromWindow,
            courseId: fallbackId,
            level: isUtbkCourse(fallbackId) ? "UTBK" : fromWindow.level === "UTBK" ? "X" : fromWindow.level,
          }
        : fromWindow
    // Jangan menulis sessionStorage saat mount: dua daftar grup tidak boleh saling menimpa.
    applyFilters(next, false, false)
    const onPopState = () => applyFilters(parseListFilters(window.location.search), false)
    window.addEventListener("popstate", onPopState)
    return () => window.removeEventListener("popstate", onPopState)
  }, [applyFilters, courseIds])

  useEffect(() => {
    let active = true
    void dbGetAllSafe<ProgressRecord>("progress").then((result) => {
      if (!active) return
      if (result.ok) {
        const map: Record<string, boolean> = {}
        for (const item of result.value) {
          if (item.completed) map[item.key] = true
        }
        setProgress(map)
      } else {
        setStorageError(`Status bab tidak dapat dibaca: ${result.error}`)
      }
      setProgressReady(true)
    })
    return () => {
      active = false
    }
  }, [])

  const utbk = isUtbkCourse(filters.courseId)
  const limitedChapters = section === "tryout" ? TRYOUT_CHAPTERS[filters.courseId] : undefined
  const chapterList = useMemo(
    () => limitedChapters ?? chaptersFor(filters.courseId, utbk ? "X" : filters.level),
    [limitedChapters, filters.courseId, filters.level, utbk]
  )
  const courseName = courses.find((course) => course.id === filters.courseId)?.name ?? ""

  const updateCurriculum = (value: string) => {
    applyFilters({ ...filters, curriculum: value }, true)
  }
  const updateLevel = (value: string) => {
    const level = levelFromValue(value)
    if (level) applyFilters({ ...filters, level }, true)
  }
  const updateCourse = (value: string) => {
    const nextUtbk = isUtbkCourse(value)
    const nextLevel = nextUtbk ? "UTBK" : filters.level === "UTBK" ? "X" : filters.level
    applyFilters({ ...filters, courseId: value, level: nextLevel }, true)
  }
  const resetFilters = () => {
    const fallback = defaultFilters()
    applyFilters(fallback, true)
  }

  return (
    <>
      {showHeader && (
        <>
          <div className="hub-eyebrow">
            Ruang belajar <span>·</span> {utbk ? "Persiapan UTBK–SNBT" : `Kelas ${filters.level}`}
          </div>
          <h1>{copy.title}</h1>
          <p className="hub-lead">{copy.subtitle}</p>
        </>
      )}

      <div
        className={`hub-filters learning-filters${showCourseSelect ? "" : " learning-filters--two"}`}
        role="group"
        aria-label="Filter bab"
      >
        <label>
          Kurikulum
          <select value={filters.curriculum} onChange={(event) => updateCurriculum(event.target.value)}>
            {curricula.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </label>
        {!utbk && (
          <label>
            Kelas
            <select value={filters.level} onChange={(event) => updateLevel(event.target.value)}>
              {levels.map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </label>
        )}
        {showCourseSelect && (
          <label>
            Pelajaran
            <select value={filters.courseId} onChange={(event) => updateCourse(event.target.value)}>
              {allowedCourses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.name}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      <section className="chapter-list" aria-label={copy.listLabel}>
        <div className="chapter-list__head">
          <div>
            <span className="chapter-list__eyebrow">{utbk ? "UTBK–SNBT" : `Kelas ${filters.level}`}</span>
            <h2>{courseName}</h2>
          </div>
          <span className="chapter-list__count">
            {chapterList.length} bab
          </span>
        </div>

        {storageError && (
          <p className="storage-error" role="alert">
            {storageError}
          </p>
        )}

        {chapterList.length === 0 ? (
          <div className="chapter-empty">
            <Circle size={22} aria-hidden="true" />
            <b>Belum ada bab untuk pilihan ini.</b>
            <span>Coba ganti kurikulum, kelas, atau pelajaran.</span>
            <button type="button" className="hub-button subtle" onClick={resetFilters}>
              Kembali ke pilihan awal
            </button>
          </div>
        ) : (
          <div className="chapter-grid">
            {chapterList.map((chapter, index) => {
              const key = `${filters.courseId}::${chapter}`
              const done = progress[key] === true
              const statusLabel = !progressReady
                ? "Memeriksa…"
                : done
                  ? copy.statusDone
                  : copy.statusTodo
              return (
                <a
                  key={chapter}
                  className="chapter-card"
                  href={detailHref(section, filters.courseId, chapter)}
                  data-chapter={chapter}
                  aria-label={`${chapter}. ${statusLabel}`}
                  onClick={() => saveLastFilters(section, filters)}
                >
                  <span className="chapter-card__num">{String(index + 1).padStart(2, "0")}</span>
                  <span className="chapter-card__body">
                    <span className="chapter-card__row">
                      <span className="chapter-card__title">{chapter}</span>
                      <span
                        className={`chapter-status ${done ? "is-done" : "is-todo"} ${
                          progressReady ? "" : "is-loading"
                        }`}
                      >
                        {done ? (
                          <CheckCircle2 size={14} aria-hidden="true" />
                        ) : (
                          <Circle size={14} aria-hidden="true" />
                        )}
                        {statusLabel}
                      </span>
                    </span>
                  </span>
                  <ArrowRight size={17} className="chapter-card__arrow" aria-hidden="true" />
                </a>
              )
            })}
          </div>
        )}

        <p className="curriculum-note">{curriculumNote(utbk)}</p>
      </section>
    </>
  )
}

function lineState(): unknown {
  if (typeof window === "undefined") return null
  return window.history.state
}
