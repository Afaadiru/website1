import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { getSessionUser } from "@/lib/session"

export const dynamic = "force-dynamic"

export async function GET() {
  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ configured: false, entries: [] })
  }

  try {
    const users = await prisma.user.findMany({
      orderBy: [{ points: "desc" }, { createdAt: "asc" }],
      take: 100,
      select: { id: true, username: true, points: true },
    })
    const me = await getSessionUser()
    return NextResponse.json({
      configured: true,
      entries: users.map((u) => ({
        id: u.id,
        name: u.username,
        points: u.points,
        isCurrentUser: me?.id === u.id,
      })),
    })
  } catch {
    return NextResponse.json({ configured: false, entries: [] })
  }
}
