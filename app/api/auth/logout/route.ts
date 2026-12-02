import { NextResponse } from "next/server"

/** Keluar dari sesi nama pengguna/kata sandi dengan menghapus cookie `triks_session`. */
export async function POST() {
  const response = NextResponse.json({ ok: true })
  response.cookies.set("triks_session", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
    expires: new Date(0),
  })
  return response
}
