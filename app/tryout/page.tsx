import { ChapterList } from "@/components/learning/chapter-list"
import { HubShell } from "@/components/learning/hub-shell"
import {
  SECTION_COPY,
  TKA_COURSES,
  UTBK_COURSES,
  courseById,
  filtersToSearch,
  isUtbkCourse,
  parseListFilters,
  type Filters,
} from "@/lib/learning-routes"

export const metadata = { title: "Tryout per bab — Triks" }

const GROUPS = [
  { key: "utbk", title: "Tryout UTBK", courseIds: UTBK_COURSES },
  { key: "tka", title: "Tryout TKA", courseIds: TKA_COURSES },
] as const

/** Filter milik satu grup; mapel grup lain diabaikan agar dua daftar tidak bertabrakan. */
function groupFilters(base: Filters, courseIds: readonly string[]): Filters {
  const courseId = courseIds.includes(base.courseId) ? base.courseId : courseIds[0]
  const utbk = isUtbkCourse(courseId)
  return {
    curriculum: base.curriculum,
    courseId,
    level: utbk ? "UTBK" : base.level === "UTBK" ? "X" : base.level,
  }
}

export default function Page({
  searchParams,
}: {
  searchParams?: Record<string, string | string[] | undefined>
}) {
  const copy = SECTION_COPY.tryout
  const filters = parseListFilters(searchParams)

  return (
    <HubShell section="tryout">
      <div className="hub-eyebrow">
        Ruang belajar <span>·</span> Tryout
      </div>
      <h1>{copy.title}</h1>
      <p className="hub-lead">{copy.subtitle}</p>

      {GROUPS.map((group) => {
        const groupFilter = groupFilters(filters, group.courseIds)
        return (
          <section className="chapter-group" key={group.key} aria-labelledby={`tryout-${group.key}-title`}>
            <h2 id={`tryout-${group.key}-title`} className="chapter-group__title">
              {group.title}
            </h2>

            <ul className="tryout-course-links" aria-label={`Mata pelajaran ${group.title}`}>
              {group.courseIds.map((courseId) => {
                const course = courseById(courseId)
                if (!course) return null
                const active = courseId === groupFilter.courseId
                return (
                  <li key={courseId}>
                    <a
                      href={`/tryout${filtersToSearch({ ...groupFilter, courseId })}`}
                      aria-current={active ? "true" : undefined}
                    >
                      {course.name}
                    </a>
                  </li>
                )
              })}
            </ul>

            <ChapterList
              section="tryout"
              initialFilters={groupFilter}
              courseIds={group.courseIds}
              showHeader={false}
              showCourseSelect={false}
            />
          </section>
        )
      })}
    </HubShell>
  )
}
