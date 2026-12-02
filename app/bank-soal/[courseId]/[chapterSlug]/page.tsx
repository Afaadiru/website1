import { notFound } from "next/navigation"
import { BankSoalDetail } from "@/components/learning/bank-soal-detail"
import { resolveDetailContext } from "@/lib/learning-routes"

export default function Page({
  params,
  searchParams,
}: {
  params: { courseId: string; chapterSlug: string }
  searchParams?: Record<string, string | string[] | undefined>
}) {
  const context = resolveDetailContext("bank-soal", params.courseId, params.chapterSlug, searchParams)
  if (!context.target || context.invalidQuery) notFound()
  return <BankSoalDetail />
}
