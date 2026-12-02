import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { getSessionUser } from "@/lib/session"

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

function isUniqueViolation(error: unknown): boolean {
  return Boolean(error && typeof error === "object" && (error as { code?: string }).code === "P2002")
}

export async function POST(request: Request) {
  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ error: "Database belum dikonfigurasi." }, { status: 503 })
  }
  const user = await getSessionUser()
  if (!user) return NextResponse.json({ error: "Masuk untuk menyimpan hasil." }, { status: 401 })

  try {
    const data = await request.json()
    const scoreValue = Number(data.score)
    const durationValue = Number(data.durationSec)
    if (!Number.isFinite(scoreValue) || !Number.isFinite(durationValue)) {
      return NextResponse.json({ error: "Skor atau durasi tidak valid." }, { status: 400 })
    }
    const score = Math.max(0, Math.min(20, Math.floor(scoreValue)))
    const durationSec = Math.max(0, Math.min(1800, Math.floor(durationValue)))
    const section = String(data.section ?? "Tryout per bab").slice(0, 100)

    const rawAttemptId = data.attemptId
    const attemptId = rawAttemptId === undefined || rawAttemptId === null ? null : String(rawAttemptId)
    if (attemptId !== null && !UUID_RE.test(attemptId)) {
      return NextResponse.json({ error: "attemptId tidak valid." }, { status: 400 })
    }

    const owner = data.owner === undefined || data.owner === null ? null : String(data.owner)
    if (owner !== null && owner !== user.username) {
      // Jangan ungkap data milik akun lain.
      return NextResponse.json({ error: "Hasil tidak dapat dikirim untuk akun ini." }, { status: 403 })
    }

    if (!attemptId) {
      // Kompatibilitas request lama tanpa attemptId (tidak idempoten).
      const attempt = await prisma.attempt.create({
        data: { userId: user.id, section, score, total: 20, durationSec },
      })
      return NextResponse.json({ id: attempt.id, score })
    }

    try {
      const attempt = await prisma.attempt.create({
        data: { id: attemptId, userId: user.id, section, score, total: 20, durationSec },
      })
      return NextResponse.json({ id: attempt.id, score })
    } catch (error) {
      if (!isUniqueViolation(error)) throw error
      // Request bersamaan: unique violation ditangani atomik oleh primary key.
      const existing = await prisma.attempt.findUnique({
        where: { id: attemptId },
        select: { id: true, userId: true, score: true },
      })
      if (!existing) {
        return NextResponse.json({ error: "Hasil sedang diproses. Coba lagi." }, { status: 409 })
      }
      if (existing.userId !== user.id) {
        return NextResponse.json({ error: "Hasil tidak dapat dikirim untuk akun ini." }, { status: 403 })
      }
      // ID sama milik user yang sama: sukses tanpa menimpa data tersimpan.
      return NextResponse.json({ id: existing.id, score: existing.score, duplicate: true })
    }
  } catch {
    return NextResponse.json({ error: "Sesi tidak valid atau hasil gagal disimpan." }, { status: 503 })
  }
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
