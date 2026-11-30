import { cookies } from "next/headers"
import { jwtVerify } from "jose"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { getAuthSecret } from "@/lib/auth-secret"

export type SessionUser = { id: string; username: string; points: number }

/**
 * Mengenali user yang sedang login dari dua sumber:
 * 1. Cookie `triks_session` (login nama pengguna / kata sandi)
 * 2. Sesi NextAuth (login Google)
 *
 * Untuk login Google, baris User dibuat otomatis agar ikut tampil di peringkat.
 */
export async function getSessionUser(): Promise<SessionUser | null> {
  if (!process.env.DATABASE_URL) return null

  const secret = getAuthSecret()
  const token = cookies().get("triks_session")?.value
  if (token && secret) {
    try {
      const { payload } = await jwtVerify(token, new TextEncoder().encode(secret))
      const user = await prisma.user.findUnique({
        where: { id: String(payload.sub) },
        select: { id: true, username: true, points: true },
      })
      if (user) return user
    } catch {
      // Token tidak valid; lanjut ke pemeriksaan NextAuth.
    }
  }

  const session = await getServerSession(authOptions)
  const label = session?.user?.email || session?.user?.name
  if (!label) return null

  try {
    return await prisma.user.upsert({
      where: { username: label },
      update: {},
      create: { username: label, passwordHash: "" },
      select: { id: true, username: true, points: true },
    })
  } catch {
    return null
  }
}
