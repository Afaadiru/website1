import { Circle } from "lucide-react"
import { ChapterList } from "@/components/learning/chapter-list"
import { HubShell } from "@/components/learning/hub-shell"
import { parseListFilters } from "@/lib/learning-routes"

export const metadata = { title: "Tryout per bab — Triks" }

export default function Page({
  searchParams,
}: {
  searchParams?: Record<string, string | string[] | undefined>
}) {
  const filters = parseListFilters(searchParams)
  return (
    <HubShell section="tryout">
      <ChapterList section="tryout" initialFilters={filters} groupTitle="Tryout UTBK" />

      <section className="chapter-group chapter-group--empty" aria-labelledby="tryout-tka-title">
        <h2 id="tryout-tka-title" className="chapter-group__title">
          Tryout TKA
        </h2>
        <div className="chapter-empty">
          <Circle size={22} aria-hidden="true" />
          <b>Belum ada data tryout TKA.</b>
          <span>Data tryout TKA belum tersedia, jadi belum ada bab yang dapat ditampilkan di sini.</span>
        </div>
      </section>
    </HubShell>
  )
}
