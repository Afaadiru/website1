import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { getSessionUser } from "@/lib/session"

export const dynamic = "force-dynamic"

/** Identitas user yang sedang login (untuk nama dan poin awal). */
export async function GET() {
  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ authenticated: false, configured: false })
  }
  try {
    const user = await getSessionUser()
    if (!user) return NextResponse.json({ authenticated: false, configured: true })
    return NextResponse.json({
      authenticated: true,
      configured: true,
      username: user.username,
      points: user.points,
    })
  } catch {
    return NextResponse.json({ authenticated: false, configured: false })
  }
}

/**
 * Sinkronkan total poin lokal ke server.
 * Nilai hanya boleh naik agar poin tidak hilang saat sinkronisasi ganda.
 */
export async function POST(request: Request) {
  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ error: "Database belum dikonfigurasi." }, { status: 503 })
  }
  try {
    const user = await getSessionUser()
    if (!user) return NextResponse.json({ error: "Masuk untuk menyimpan poin." }, { status: 401 })

    const body = await request.json()
    const raw = Number(body?.points)
    if (!Number.isFinite(raw)) return NextResponse.json({ error: "Nilai poin tidak valid." }, { status: 400 })
    const points = Math.max(0, Math.min(1_000_000, Math.floor(raw)))
    if (points <= user.points) return NextResponse.json({ points: user.points })

    const updated = await prisma.user.update({
      where: { id: user.id },
      data: { points },
      select: { points: true },
    })
    return NextResponse.json({ points: updated.points })
  } catch {
    return NextResponse.json({ error: "Poin gagal disimpan." }, { status: 503 })
  }
}
