import { notFound } from "next/navigation"
import { MateriDetail } from "@/components/learning/materi-detail"
import { resolveDetailContext } from "@/lib/learning-routes"

export default function Page({
  params,
  searchParams,
}: {
  params: { courseId: string; chapterSlug: string }
  searchParams?: Record<string, string | string[] | undefined>
}) {
  const context = resolveDetailContext("materi", params.courseId, params.chapterSlug, searchParams)
  if (!context.target || context.invalidQuery) notFound()
  return <MateriDetail />
}
