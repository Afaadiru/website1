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
      <ChapterList section="tryout" initialFilters={filters} />
    </HubShell>
  )
}
