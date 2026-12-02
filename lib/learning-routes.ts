import { chaptersFor, courses, curricula, levels } from "@/lib/catalog"

export const UTBK_COURSES = ["pu", "ppu", "pbm", "pk", "lit-id", "lit-en", "pm"] as const
export const TKA_COURSES = ["mtk", "bindo", "bing"] as const

/**
 * Batas bab tryout per mapel. Bahasa Indonesia hanya memakai topik kelas XI
 * sesuai pemetaan konten; mapel lain tidak dibatasi.
 */
export const TRYOUT_CHAPTERS: Record<string, readonly string[]> = {
  bindo: ["Teks prosedur", "Teks eksplanasi", "Ceramah dan editorial", "Proposal dan karya ilmiah", "Drama dan apresiasi sastra"],
}
export type Section = "materi" | "diktat" | "bank-soal" | "tryout"

export type Filters = {
  curriculum: string
  level: string
  courseId: string
}

export type ChapterTarget = {
  courseId: string
  courseName: string
  chapter: string
  level: string
  isUtbk: boolean
}

const CURRICULUM_SLUGS: Record<string, string> = {
  "Kurikulum Merdeka": "kurikulum-merdeka",
  "Kurikulum 2013": "kurikulum-2013",
}

export function isUtbkCourse(courseId: string): boolean {
  return (UTBK_COURSES as readonly string[]).includes(courseId)
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

export function curriculumSlug(value: string): string {
  return CURRICULUM_SLUGS[value] ?? CURRICULUM_SLUGS[curricula[0]]
}

export function curriculumFromSlug(value: string | null | undefined): string | null {
  if (!value) return null
  const found = Object.entries(CURRICULUM_SLUGS).find(([, slug]) => slug === value)
  return found ? found[0] : null
}

export function levelFromValue(value: string | null | undefined): string | null {
  if (!value) return null
  if (value === "UTBK") return "UTBK"
  return (levels as readonly string[]).includes(value) ? value : null
}

export function courseById(courseId: string) {
  return courses.find((course) => course.id === courseId) ?? null
}

export function levelForChapter(courseId: string, chapter: string): string | null {
  if (isUtbkCourse(courseId)) return "UTBK"
  for (const level of levels) {
    if (chaptersFor(courseId, level).includes(chapter)) return level
  }
  return null
}

export function resolveTarget(courseId: string, chapterSlug: string): ChapterTarget | null {
  const course = courseById(courseId)
  if (!course) return null
  const chapter = course.chapters.find((item) => slugify(item) === chapterSlug)
  if (!chapter) return null
  const level = levelForChapter(courseId, chapter)
  if (!level) return null
  return {
    courseId,
    courseName: course.name,
    chapter,
    level,
    isUtbk: isUtbkCourse(courseId),
  }
}

export function defaultFilters(): Filters {
  return { curriculum: curricula[0], level: "X", courseId: courses[0]?.id ?? "mtk" }
}

function asString(value: unknown): string | undefined {
  if (typeof value === "string") return value
  if (Array.isArray(value) && typeof value[0] === "string") return value[0]
  return undefined
}

function readSearchValue(
  search: string | URLSearchParams | Record<string, string | string[] | undefined> | undefined,
  key: string
): string | undefined {
  if (!search) return undefined
  if (typeof search === "string") {
    const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search)
    return params.get(key) ?? undefined
  }
  if (search instanceof URLSearchParams) return search.get(key) ?? undefined
  return asString(search[key])
}

/** Filter daftar: nilai tidak valid kembali ke default (bukan 404). */
export function parseListFilters(
  search: string | URLSearchParams | Record<string, string | string[] | undefined> | undefined
): Filters {
  const fallback = defaultFilters()
  const curriculum = curriculumFromSlug(readSearchValue(search, "kurikulum")) ?? fallback.curriculum
  let courseId = readSearchValue(search, "pelajaran")
  if (!courseId || !courseById(courseId)) courseId = fallback.courseId
  const utbk = isUtbkCourse(courseId)
  const level = utbk ? "UTBK" : levelFromValue(readSearchValue(search, "kelas")) ?? fallback.level
  return { curriculum, level, courseId }
}

export function filtersToSearch(filters: Filters): string {
  const params = new URLSearchParams()
  params.set("kurikulum", curriculumSlug(filters.curriculum))
  if (!isUtbkCourse(filters.courseId)) params.set("kelas", filters.level)
  params.set("pelajaran", filters.courseId)
  return `?${params.toString()}`
}

export function listHref(section: Section, filters: Filters): string {
  return `/${section}${filtersToSearch(filters)}`
}

export function detailHref(section: Section, courseId: string, chapter: string): string {
  return `/${section}/${encodeURIComponent(courseId)}/${encodeURIComponent(slugify(chapter))}`
}

export function tryoutPrepHref(courseId: string, chapter: string): string {
  return detailHref("tryout", courseId, chapter)
}

export function tryoutWorkHref(courseId: string, chapter: string): string {
  return `${tryoutPrepHref(courseId, chapter)}/kerja`
}

const FILTER_STORAGE_PREFIX = "triks-filters:"

export function saveLastFilters(section: Section, filters: Filters) {
  if (typeof window === "undefined") return
  try {
    window.sessionStorage.setItem(`${FILTER_STORAGE_PREFIX}${section}`, JSON.stringify(filters))
  } catch {
    // sessionStorage bisa diblokir; default tetap dipakai.
  }
}

export function readLastFilters(section: Section): Filters | null {
  if (typeof window === "undefined") return null
  try {
    const raw = window.sessionStorage.getItem(`${FILTER_STORAGE_PREFIX}${section}`)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<Filters>
    if (!parsed || typeof parsed !== "object") return null
    const parsedCurriculum = String(parsed.curriculum ?? "")
    const curriculum = (curricula as readonly string[]).includes(parsedCurriculum)
      ? parsedCurriculum
      : null
    const course = courseById(String(parsed.courseId ?? ""))
    if (!curriculum || !course) return null
    const utbk = isUtbkCourse(course.id)
    const level = utbk ? "UTBK" : levelFromValue(String(parsed.level ?? ""))
    if (!level) return null
    return { curriculum, level, courseId: course.id }
  } catch {
    return null
  }
}

function filtersForTarget(target: ChapterTarget, curriculum: string): Filters {
  return {
    curriculum,
    level: target.level,
    courseId: target.courseId,
  }
}

export type DetailContext = {
  target: ChapterTarget | null
  filters: Filters | null
  invalidQuery: boolean
}

/**
 * Konteks halaman detail: URL tanpa query memakai filter terakhir dari
 * sessionStorage bila cocok dengan bab; jika tidak, default diturunkan dari
 * pelajaran + bab. Query opsional hanya diterima jika valid dan cocok.
 */
export function resolveDetailContext(
  section: Section,
  courseId: string,
  chapterSlug: string,
  search?: string | URLSearchParams | Record<string, string | string[] | undefined>
): DetailContext {
  const target = resolveTarget(courseId, chapterSlug)
  if (!target) return { target: null, filters: null, invalidQuery: false }

  const queryCurriculumRaw = readSearchValue(search, "kurikulum")
  const queryLevelRaw = readSearchValue(search, "kelas")
  let queryCurriculum: string | null = null
  if (queryCurriculumRaw !== undefined) {
    queryCurriculum = curriculumFromSlug(queryCurriculumRaw)
    if (!queryCurriculum) return { target, filters: null, invalidQuery: true }
  }
  if (queryLevelRaw !== undefined) {
    if (target.isUtbk) return { target, filters: null, invalidQuery: true }
    const level = levelFromValue(queryLevelRaw)
    if (!level || level !== target.level) return { target, filters: null, invalidQuery: true }
  }

  if (queryCurriculum) {
    return {
      target,
      filters: filtersForTarget(target, queryCurriculum),
      invalidQuery: false,
    }
  }

  const saved = readLastFilters(section)
  if (
    saved &&
    saved.courseId === target.courseId &&
    (target.isUtbk ? saved.level === "UTBK" : saved.level === target.level)
  ) {
    return { target, filters: saved, invalidQuery: false }
  }

  return {
    target,
    filters: filtersForTarget(target, curricula[0]),
    invalidQuery: false,
  }
}

export function backHref(section: Section, filters: Filters): string {
  return listHref(section, filters)
}

export function chapterKey(courseId: string, chapter: string): string {
  return `${courseId}::${chapter}`
}

export const SECTION_COPY: Record<
  Section,
  { title: string; subtitle: string; listLabel: string; statusDone: string; statusTodo: string }
> = {
  materi: {
    title: "Materi belajar",
    subtitle: "Pilih bab, lalu baca uraian lengkap dengan contoh dan notasi.",
    listLabel: "Daftar bab materi",
    statusDone: "Sudah dipelajari",
    statusTodo: "Belum dipelajari",
  },
  diktat: {
    title: "Diktat ringkas",
    subtitle: "Pilih bab untuk ringkasan singkat, rumus, dan latihan.",
    listLabel: "Daftar bab diktat",
    statusDone: "Sudah dipelajari",
    statusTodo: "Belum dipelajari",
  },
  "bank-soal": {
    title: "Bank soal per bab",
    subtitle: "Pilih bab untuk berlatih 20 soal dengan pembahasan.",
    listLabel: "Daftar bab latihan",
    statusDone: "Latihan selesai",
    statusTodo: "Belum selesai",
  },
  tryout: {
    title: "Tryout per bab",
    subtitle: "Pilih bab untuk simulasi 20 soal berdurasi 30 menit.",
    listLabel: "Daftar bab tryout",
    statusDone: "Sudah dicoba",
    statusTodo: "Belum dicoba",
  },
}

export function curriculumNote(isUtbk: boolean): string {
  return isUtbk
    ? "Topik persiapan mengikuti subtes UTBK–SNBT; lihat kerangka resmi untuk cakupan terbaru."
    : "Capaian Kurikulum Merdeka ditetapkan per fase. Urutan dan kedalaman topik dapat berbeda mengikuti ATP sekolah."
}
