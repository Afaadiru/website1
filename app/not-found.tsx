export const metadata = { title: "Halaman tidak ditemukan — Triks" }

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="not-found-card">
        <p className="hub-eyebrow">404 · Triks</p>
        <h1>Halaman tidak ditemukan</h1>
        <p className="not-found-lead">
          Bab atau halaman yang kamu buka tidak tersedia. Periksa kembali tautannya atau pilih
          bab dari daftar.
        </p>
        <div className="not-found-links">
          <a href="/materi" className="hub-button">
            Materi
          </a>
          <a href="/diktat" className="hub-button subtle">
            Diktat
          </a>
          <a href="/bank-soal" className="hub-button subtle">
            Bank soal
          </a>
          <a href="/tryout" className="hub-button subtle">
            Tryout
          </a>
        </div>
        <a href="/" className="not-found-home">
          Kembali ke beranda
        </a>
      </div>
    </main>
  )
}
