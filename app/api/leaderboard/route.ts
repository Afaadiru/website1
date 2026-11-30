import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { getSessionUser } from "@/lib/session"

export const dynamic = "force-dynamic"

export async function GET() {
  if (!process.env.DATABASE_URL) {
    // Jangan diam-diam mengembalikan daftar kosong: beri tahu klien penyebabnya.
    console.error("[leaderboard] DATABASE_URL belum diatur di environment deployment.")
    return NextResponse.json(
      { configured: false, ready: false, entries: [], error: "Basis data belum tersambung (DATABASE_URL kosong)." },
      { status: 503 }
    )
  }

  let users: { id: string; username: string; points: number }[]
  try {
    users = await prisma.user.findMany({
      orderBy: [{ points: "desc" }, { createdAt: "asc" }],
      take: 100,
      select: { id: true, username: true, points: true },
    })
  } catch (error) {
    // Penyebab umum: tabel/kolom belum dibuat (harus `npm run db:push`).
    console.error("[leaderboard] gagal membaca daftar user dari database:", error)
    return NextResponse.json(
      {
        configured: true,
        ready: false,
        entries: [],
        error: "Peringkat gagal dibaca dari database. Pastikan skema sudah di-push (`npm run db:push`).",
      },
      { status: 500 }
    )
  }

  // Identitas user hanya untuk menandai baris "Kamu". Kegagalan sesi
  // tidak boleh menggagalkan seluruh papan peringkat.
  let me: Awaited<ReturnType<typeof getSessionUser>> = null
  try {
    me = await getSessionUser()
  } catch (error) {
    console.error("[leaderboard] gagal membaca sesi user:", error)
  }

  return NextResponse.json({
    configured: true,
    ready: true,
    entries: users.map((u) => ({
      id: u.id,
      name: u.username,
      points: u.points,
      isCurrentUser: me?.id === u.id,
    })),
  })
}
