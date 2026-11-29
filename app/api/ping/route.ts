import { NextResponse } from "next/server"

const NO_STORE = {
  "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
}

export async function GET() {
  return NextResponse.json({ ok: true, ts: Date.now() }, { status: 200, headers: NO_STORE })
}

export async function HEAD() {
  return new NextResponse(null, { status: 200, headers: NO_STORE })
}
