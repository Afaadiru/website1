import { NextResponse } from "next/server"
import { compare } from "bcryptjs"
import { SignJWT } from "jose"
import { prisma } from "@/lib/prisma"
import { getAuthSecret, isDatabaseConfigured } from "@/lib/auth-secret"
export async function POST(request: Request) {
  const form = await request.formData()
  const username = String(form.get("username") ?? "").trim()
  const password = String(form.get("password") ?? "")
  const secret = getAuthSecret()
  if (!isDatabaseConfigured() || !secret) return NextResponse.json({ error: "Server belum dikonfigurasi: isi DATABASE_URL dan AUTH_SECRET (atau NEXTAUTH_SECRET) di pengaturan deployment." }, { status: 503 })
  try {
    const user = await prisma.user.findUnique({ where: { username } })
    if (!user || !(await compare(password, user.passwordHash))) return NextResponse.json({ error: "Nama pengguna atau kata sandi salah." }, { status: 401 })
    const token = await new SignJWT({ username: user.username }).setProtectedHeader({ alg: "HS256" }).setSubject(user.id).setIssuedAt().setExpirationTime("7d").sign(new TextEncoder().encode(secret))
    // Respons JSON (bukan redirect) agar form bisa menangani error tanpa meninggalkan halaman.
    const response = NextResponse.json({ ok: true, username: user.username })
    response.cookies.set("triks_session", token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 7 })
    return response
  } catch { return NextResponse.json({ error: "Tidak dapat terhubung ke database." }, { status: 503 }) }
}
