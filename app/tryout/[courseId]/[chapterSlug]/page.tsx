import { notFound } from "next/navigation"
import { TryoutPrep } from "@/components/learning/tryout-prep"
import { resolveDetailContext } from "@/lib/learning-routes"

export default function Page({
  params,
  searchParams,
}: {
  params: { courseId: string; chapterSlug: string }
  searchParams?: Record<string, string | string[] | undefined>
}) {
  const context = resolveDetailContext("tryout", params.courseId, params.chapterSlug, searchParams)
  if (!context.target || context.invalidQuery) notFound()
  return <TryoutPrep />
}
