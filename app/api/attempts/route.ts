import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { getSessionUser } from "@/lib/session"

export async function POST(request: Request) {
  if (!process.env.DATABASE_URL) return NextResponse.json({ error: "Database belum dikonfigurasi." }, { status: 503 })
  const user = await getSessionUser()
  if (!user) return NextResponse.json({ error: "Masuk untuk menyimpan hasil." }, { status: 401 })
  try {
    const data = await request.json()
    const score = Math.max(0, Math.min(20, Number(data.score)))
    const durationSec = Math.max(0, Math.min(1800, Number(data.durationSec)))
    const attempt = await prisma.attempt.create({ data: { userId: user.id, section: String(data.section ?? "Tryout per bab").slice(0, 100), score, total: 20, durationSec } })
    return NextResponse.json({ id: attempt.id, score })
  } catch { return NextResponse.json({ error: "Sesi tidak valid atau hasil gagal disimpan." }, { status: 401 }) }
}

export async function GET() {
  if (!process.env.DATABASE_URL) return NextResponse.json({ entries: [], configured: false, error: "DATABASE_URL belum diatur." })
  try {
    const attempts = await prisma.attempt.findMany({ orderBy: [{ score: "desc" }, { createdAt: "asc" }], take: 50, include: { user: { select: { username: true } } } })
    return NextResponse.json({ configured: true, entries: attempts.map((a) => ({ username: a.user.username, score: a.score, total: a.total, createdAt: a.createdAt })) })
  } catch (error) {
    console.error("[attempts] gagal membaca hasil tryout:", error)
    return NextResponse.json({ configured: true, entries: [], error: "Hasil tryout gagal dibaca dari database." })
  }
}
