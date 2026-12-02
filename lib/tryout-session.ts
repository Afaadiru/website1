import { courses, makeQuestions } from "@/lib/catalog"
import {
  dbGetSafe,
  dbPutSafe,
  dbUpdateSafe,
  type DbResult,
  type LocalAttemptRecord,
  type OutboxItem,
  type ProgressRecord,
} from "@/lib/db"
import { chapterKey } from "@/lib/learning-routes"

export const TRYOUT_DURATION_SEC = 30 * 60
export const TRYOUT_TOTAL = 20

export type TryoutPhase = "active" | "finalizing" | "finalized"

export type TryoutResult = {
  score: number
  wrong: number
  earned: number
  durationSec: number
  total: number
  attemptId: string
  finishedAt: number
}

export type TryoutSession = {
  key: string
  owner: string
  courseId: string
  chapter: string
  curriculum: string
  level: string
  attemptId: string
  startedAt: number
  endsAt: number
  answers: Record<string, number>
  questionIndex: number
  phase: TryoutPhase
  result?: TryoutResult
  finalizeStartedAt?: number
  finalizedAt?: number
  updatedAt: number
}

type MetaRecord<T> = { key: string; value: T }

export type SessionLoad = DbResult<TryoutSession | undefined>

export function tryoutSessionKey(owner: string, courseId: string, chapter: string) {
  return `tryout-session:${owner}:${courseId}::${chapter}`
}

export function newAttemptId(): string {
  try {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      return crypto.randomUUID()
    }
    if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
      const bytes = crypto.getRandomValues(new Uint8Array(16))
      bytes[6] = (bytes[6] & 0x0f) | 0x40
      bytes[8] = (bytes[8] & 0x3f) | 0x80
      const hex = [...bytes].map((value) => value.toString(16).padStart(2, "0"))
      return `${hex.slice(0, 4).join("")}-${hex.slice(4, 6).join("")}-${hex.slice(6, 8).join("")}-${hex
        .slice(8, 10)
        .join("")}-${hex.slice(10, 16).join("")}`
    }
  } catch {
    // fallthrough
  }
  return `att-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
}

export async function getTryoutSession(
  owner: string,
  courseId: string,
  chapter: string
): Promise<SessionLoad> {
  const key = tryoutSessionKey(owner, courseId, chapter)
  const result = await dbGetSafe<MetaRecord<TryoutSession>>("meta", key)
  if (!result.ok) return { ok: false, error: result.error }
  return { ok: true, value: result.value?.value }
}

/**
 * Membuat sesi baru hanya jika tidak ada sesi aktif/finalizing untuk pemilik dan
 * bab yang sama. Sesi finalized boleh diganti dengan attemptId baru.
 */
export async function createTryoutSession(params: {
  owner: string
  courseId: string
  chapter: string
  curriculum: string
  level: string
}): Promise<DbResult<{ session: TryoutSession; reused: boolean }>> {
  const key = tryoutSessionKey(params.owner, params.courseId, params.chapter)
  const now = Date.now()
  const result = await dbUpdateSafe<MetaRecord<TryoutSession>>("meta", key, (current) => {
    const existing = current?.value
    if (
      existing &&
      existing.owner === params.owner &&
      (existing.phase === "active" || existing.phase === "finalizing")
    ) {
      return { value: current, changed: false }
    }
    const session: TryoutSession = {
      key,
      owner: params.owner,
      courseId: params.courseId,
      chapter: params.chapter,
      curriculum: params.curriculum,
      level: params.level,
      attemptId: newAttemptId(),
      startedAt: now,
      endsAt: now + TRYOUT_DURATION_SEC * 1000,
      answers: {},
      questionIndex: 0,
      phase: "active",
      updatedAt: now,
    }
    return { value: { key, value: session }, changed: true }
  })
  if (!result.ok) return { ok: false, error: result.error }
  const session = result.value.value?.value
  if (!session) return { ok: false, error: "Sesi tryout gagal dibuat." }
  return { ok: true, value: { session, reused: session.attemptId !== undefined && result.value.changed === false } }
}

/** Menyimpan satu jawaban tanpa menimpa jawaban pertanyaan lain (dua tab). */
export async function saveTryoutAnswer(params: {
  owner: string
  courseId: string
  chapter: string
  questionIndex: number
  optionIndex: number
  now?: number
}): Promise<DbResult<{ session?: TryoutSession; saved: boolean; expired: boolean }>> {
  const now = params.now ?? Date.now()
  const key = tryoutSessionKey(params.owner, params.courseId, params.chapter)
  const result = await dbUpdateSafe<MetaRecord<TryoutSession>>("meta", key, (current) => {
    const session = current?.value
    if (!session) return { value: current ?? null, changed: false }
    if (session.phase !== "active" || now >= session.endsAt) {
      return { value: current, changed: false }
    }
    const answers = { ...session.answers, [String(params.questionIndex)]: params.optionIndex }
    const next: TryoutSession = {
      ...session,
      answers,
      questionIndex: params.questionIndex,
      updatedAt: now,
    }
    return { value: { key, value: next }, changed: true }
  })
  if (!result.ok) return { ok: false, error: result.error }
  const session = result.value.value?.value
  return {
    ok: true,
    value: {
      session,
      saved: result.value.changed,
      expired: Boolean(session && now >= session.endsAt),
    },
  }
}

export async function saveTryoutIndex(params: {
  owner: string
  courseId: string
  chapter: string
  questionIndex: number
  now?: number
}): Promise<DbResult<{ session?: TryoutSession }>> {
  const now = params.now ?? Date.now()
  const key = tryoutSessionKey(params.owner, params.courseId, params.chapter)
  const result = await dbUpdateSafe<MetaRecord<TryoutSession>>("meta", key, (current) => {
    const session = current?.value
    if (!session || session.phase !== "active" || now >= session.endsAt) {
      return { value: current ?? null, changed: false }
    }
    return {
      value: { key, value: { ...session, questionIndex: params.questionIndex, updatedAt: now } },
      changed: true,
    }
  })
  if (!result.ok) return { ok: false, error: result.error }
  return { ok: true, value: { session: result.value.value?.value } }
}

function buildResult(session: TryoutSession, now: number): TryoutResult {
  const questions = makeQuestions(session.courseId, session.chapter)
  let score = 0
  for (let index = 0; index < questions.length; index += 1) {
    if (session.answers[String(index)] === questions[index].answer) score += 1
  }
  const total = questions.length
  const wrong = Math.max(0, total - score)
  const earned = 10 + score * 3
  const endBoundary = Math.min(now, session.endsAt)
  const durationSec = Math.max(
    0,
    Math.min(
      TRYOUT_DURATION_SEC,
      Math.round((endBoundary - session.startedAt) / 1000)
    )
  )
  return {
    score,
    wrong,
    earned,
    durationSec,
    total,
    attemptId: session.attemptId,
    finishedAt: now,
  }
}

async function finalizeInner(params: {
  owner: string
  courseId: string
  chapter: string
  awardPoints: (amount: number, uniqueKey: string) => { added: boolean; total: number }
  now?: number
}): Promise<DbResult<{ result: TryoutResult; session: TryoutSession }>> {
  const now = params.now ?? Date.now()
  const key = tryoutSessionKey(params.owner, params.courseId, params.chapter)

  const loaded = await getTryoutSession(params.owner, params.courseId, params.chapter)
  if (!loaded.ok) return { ok: false, error: loaded.error }
  let session = loaded.value
  if (!session) return { ok: false, error: "Sesi tryout tidak ditemukan." }
  if (session.phase === "finalized" && session.result) {
    return { ok: true, value: { result: session.result, session } }
  }

  if (session.phase === "active" || !session.result) {
    const result = buildResult(session, now)
    const cas = await dbUpdateSafe<MetaRecord<TryoutSession>>("meta", key, (current) => {
      const currentSession = current?.value
      if (!currentSession) return { value: current ?? null, changed: false }
      if (currentSession.phase === "finalized" || currentSession.result) {
        return { value: current, changed: false }
      }
      const next: TryoutSession = {
        ...currentSession,
        phase: "finalizing",
        result,
        finalizeStartedAt: now,
        updatedAt: now,
      }
      return { value: { key, value: next }, changed: true }
    })
    if (!cas.ok) return { ok: false, error: cas.error }
    session = cas.value.value?.value
    if (!session) return { ok: false, error: "Sesi tryout hilang saat finalisasi." }
    if (session.phase === "finalized" && session.result) {
      return { ok: true, value: { result: session.result, session } }
    }
  }

  const result = session.result
  if (!result) return { ok: false, error: "Hasil tryout belum dapat dihitung." }

  const attemptId = session.attemptId
  const attemptKey = chapterKey(session.courseId, session.chapter)
  const courseName = courses.find((course) => course.id === session.courseId)?.name ?? session.courseId

  // 1) Attempt lokal dengan ID tetap (upsert idempoten, tidak menimpa synced).
  const existingAttempt = await dbGetSafe<LocalAttemptRecord>("attempts", attemptId)
  if (!existingAttempt.ok) return { ok: false, error: existingAttempt.error }
  if (!existingAttempt.value) {
    const written = await dbPutSafe<LocalAttemptRecord>("attempts", {
      id: attemptId,
      section: `${courseName} · ${session.chapter}`,
      courseId: session.courseId,
      chapter: session.chapter,
      score: result.score,
      total: result.total,
      durationSec: result.durationSec,
      answers: Object.fromEntries(
        Object.entries(session.answers).map(([index, value]) => [Number(index), value])
      ),
      synced: false,
      createdAt: result.finishedAt,
    })
    if (!written.ok) return { ok: false, error: written.error }
  }

  // 2) Progres: completed tidak pernah kembali false.
  const progress = await dbUpdateSafe<ProgressRecord>("progress", attemptKey, (current) => ({
    value: {
      key: attemptKey,
      courseId: session!.courseId,
      chapter: session!.chapter,
      curriculum: session!.curriculum,
      level: session!.level,
      completed: true,
      lastQuestionIndex: current?.lastQuestionIndex ?? session!.questionIndex,
      updatedAt: now,
    },
  }))
  if (!progress.ok) return { ok: false, error: progress.error }

  // 3) Poin lokal dengan unique key attemptId (idempoten).
  params.awardPoints(result.earned, `tryout:${session.courseId}:${session.chapter}:${attemptId}`)

  // 4) Outbox lokal dengan ID deterministik; upsert tanpa menghapus item gagal.
  const outboxId = `attempt:${attemptId}`
  const existingOutbox = await dbGetSafe<OutboxItem>("outbox", outboxId)
  if (!existingOutbox.ok) return { ok: false, error: existingOutbox.error }
  if (!existingOutbox.value) {
    const body = JSON.stringify({
      attemptId,
      owner: session.owner,
      score: result.score,
      durationSec: result.durationSec,
      total: result.total,
      section: `${courseName} · ${session.chapter}`,
    })
    const written = await dbPutSafe<OutboxItem>("outbox", {
      id: outboxId,
      url: "/api/attempts",
      method: "POST",
      body,
      attemptId,
      owner: session.owner,
      createdAt: result.finishedAt,
      retries: 0,
    })
    if (!written.ok) return { ok: false, error: written.error }
  }

  // 5) Baru setelah semua penyimpanan lokal (termasuk outbox) berhasil.
  const finalized = await dbUpdateSafe<MetaRecord<TryoutSession>>("meta", key, (current) => {
    const currentSession = current?.value
    if (!currentSession) return { value: current ?? null, changed: false }
    if (currentSession.phase === "finalized") return { value: current, changed: false }
    return {
      value: {
        key,
        value: {
          ...currentSession,
          phase: "finalized",
          result: currentSession.result ?? result,
          finalizedAt: now,
          updatedAt: now,
        },
      },
      changed: true,
    }
  })
  if (!finalized.ok) return { ok: false, error: finalized.error }
  const finalSession = finalized.value.value?.value
  if (!finalSession || finalSession.phase !== "finalized") {
    return { ok: false, error: "Sesi tryout gagal ditandai final." }
  }

  return { ok: true, value: { result: finalSession.result ?? result, session: finalSession } }
}

/**
 * Finalisasi idempoten. Web Locks mencegah dua tab menjalankan langkah yang sama;
 * compare-and-set di IndexedDB menjaga bila lock tidak tersedia.
 */
export async function finalizeTryout(params: {
  owner: string
  courseId: string
  chapter: string
  awardPoints: (amount: number, uniqueKey: string) => { added: boolean; total: number }
  now?: number
}): Promise<DbResult<{ result: TryoutResult; session: TryoutSession }>> {
  const locks = typeof navigator !== "undefined" ? navigator.locks : undefined
  const key = tryoutSessionKey(params.owner, params.courseId, params.chapter)
  if (locks && typeof locks.request === "function") {
    return locks.request(`tryout-finalize:${key}`, async () => finalizeInner(params))
  }
  return finalizeInner(params)
}
