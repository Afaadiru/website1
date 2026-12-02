"use client"

export function SectionError({
  title,
  message,
  reset,
}: {
  title: string
  message: string
  reset: () => void
}) {
  return (
    <main className="hub-main" style={{ maxWidth: 640, margin: "8vh auto", padding: "24px" }}>
      <div className="chapter-empty" role="alert">
        <b>{title}</b>
        <span>{message}</span>
        <button type="button" className="hub-button" onClick={() => reset()}>
          Coba lagi
        </button>
        <a className="hub-button subtle" href="/materi">
          Buka materi offline
        </a>
      </div>
    </main>
  )
}
