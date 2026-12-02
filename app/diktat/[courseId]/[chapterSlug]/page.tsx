import { notFound } from "next/navigation"
import { DiktatDetail } from "@/components/learning/diktat-detail"
import { resolveDetailContext } from "@/lib/learning-routes"

export default function Page({
  params,
  searchParams,
}: {
  params: { courseId: string; chapterSlug: string }
  searchParams?: Record<string, string | string[] | undefined>
}) {
  const context = resolveDetailContext("diktat", params.courseId, params.chapterSlug, searchParams)
  if (!context.target || context.invalidQuery) notFound()
  return <DiktatDetail />
}
