import { ChapterList } from "@/components/learning/chapter-list"
import { HubShell } from "@/components/learning/hub-shell"
import { parseListFilters } from "@/lib/learning-routes"

export const metadata = { title: "Bank soal per bab — Triks" }

export default function Page({
  searchParams,
}: {
  searchParams?: Record<string, string | string[] | undefined>
}) {
  const filters = parseListFilters(searchParams)
  return (
    <HubShell section="bank-soal">
      <ChapterList section="bank-soal" initialFilters={filters} />
    </HubShell>
  )
}
