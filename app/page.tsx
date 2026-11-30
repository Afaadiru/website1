"use client"

import { useState } from "react"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import katex from "katex";
import FeaturesWithPanel from "@/components/ui/features-with-panel";
import MotionFooter from "@/components/ui/motion-footer";
import { UserMenu } from "@/components/UserMenu";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useUserPoints } from "@/hooks/useUserPoints";
import { isHomePath } from "@/lib/nav";

type StudyMode = "materi" | "latihan" | "tryout"

const modeTabs: { id: StudyMode; label: string }[] = [
  { id: "materi", label: "Materi" },
  { id: "latihan", label: "Latihan" },
  { id: "tryout", label: "Tryout" },
]

const answerOptions = [
  { id: "a", value: "3" },
  { id: "b", value: "5" },
  { id: "c", value: "8" },
  { id: "d", value: "15" },
]

function Arrow() {
  return (
    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path className="m-arrow__stem" d="M1 6h8" />
      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  )
}

function MathInline({ math }: { math: string }) {
  return <span className="home-math" dangerouslySetInnerHTML={{ __html: katex.renderToString(math, { throwOnError: false }) }} />
}

function Navbar({ onModeChange }: { onModeChange: (mode: StudyMode) => void }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const isHomePage = isHomePath(usePathname())
  const { addPoints } = useUserPoints()
  return (
    <header className={`nav nav--centre${menuOpen ? " is-open" : ""}`}>
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">Lompat ke konten</a>
        <a className="nav__logo" href="#top" aria-label="Triks, beranda">
          <span className="mark" data-mark="stack" aria-hidden="true" />
          Triks
        </a>
        <nav className="nav__links" aria-label="Navigasi utama">
          <div className="nav__item"><a className="nav__link" href="/materi" onClick={() => setMenuOpen(false)}>Materi</a></div>
          <div className="nav__item"><a className="nav__link" href="/bank-soal" onClick={() => { onModeChange("latihan"); setMenuOpen(false) }}>Bank soal</a></div>
          <div className="nav__item"><a className="nav__link" href="/tryout" onClick={() => { onModeChange("tryout"); setMenuOpen(false) }}>Tryout</a></div>
          <div className="nav__item"><a className="nav__link" href="/diktat" onClick={() => setMenuOpen(false)}>Diktat</a></div>
          <div className="nav__item"><a className="nav__link" href="/ranking" onClick={() => setMenuOpen(false)}>Peringkat</a></div>
        </nav>
        <div className="nav__actions">
          <ThemeToggle />
          <UserMenu className="nav__link" />
          {isHomePage && (
            <a className="btn btn--primary" href="/materi" onClick={() => addPoints(5, "start:home")}>
              Mulai Belajar <Arrow />
            </a>
          )}
        </div>
        <button className="nav__toggle" type="button" aria-expanded={menuOpen} aria-label={menuOpen ? "Tutup menu" : "Buka menu"} onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}</button>
      </div>
    </header>
  )
}

function PracticePreview({ mode, onModeChange }: { mode: StudyMode; onModeChange: (mode: StudyMode) => void }) {
  const [answer, setAnswer] = useState<string | null>(null)
  const [checked, setChecked] = useState(false)

  return (
    <div className="ui app-frame study-window" role="group" aria-label="Pratinjau aplikasi belajar Triks">
      <div className="window-bar">
        <div className="window-dots" aria-hidden="true"><i /><i /><i /></div>
        <span>triks / ruang-belajar</span>
        <span className="window-account">Contoh</span>
      </div>
      <div className="study-layout">
        <aside className="study-sidebar" aria-label="Menu belajar">
          <a className="side-brand" href="#top"><span className="mark" data-mark="stack" aria-hidden="true" />Triks</a>
          <span className="side-label">Ruang belajar</span>
          <a className="side-link side-link--active" href="/materi"><span className="side-symbol">01</span>Materi</a>
          <a className="side-link" href="/bank-soal"><span className="side-symbol">02</span>Latihan</a>
          <a className="side-link" href="/tryout"><span className="side-symbol">03</span>Tryout</a>
          <a className="side-link" href="/bank-soal"><span className="side-symbol">04</span>Pembahasan</a>
          <div className="sidebar-progress">
            <span className="side-label">Contoh bab</span>
            <span className="progress-copy"><b>Persamaan linear</b></span>
          </div>
        </aside>
        <section className="study-main" aria-label="Materi dan latihan">
          <div className="study-topline">
            <div><span className="crumb">Persiapan ujian <span>/</span> Matematika</span><h2>Ruang belajar</h2></div>
            <span className="study-date">Contoh</span>
          </div>
          <div className="study-welcome">
            <div><p className="study-kicker">Pratinjau interaktif</p><h3>Materi, latihan, dan tryout.</h3><p>Contoh tampilan untuk satu topik matematika.</p></div>
          </div>
          <div className="study-tabs" role="group" aria-label="Mode belajar">
            {modeTabs.map((tab) => (
              <button key={tab.id} className="study-tab" type="button" aria-pressed={mode === tab.id} onClick={() => { setAnswer(null); setChecked(false); onModeChange(tab.id) }}>
                {tab.label}
              </button>
            ))}
          </div>
          <div className="exercise-panel" id="study-panel" aria-live="polite">
            {mode === "materi" ? (
              <div className="mode-content">
                <div className="exercise-heading"><div><span className="exercise-label">Contoh materi · Aljabar</span><h3>Persamaan linear</h3></div></div>
                <p className="lesson-line">Persamaan linear memiliki variabel berpangkat satu. Untuk mencari nilainya, lakukan operasi yang sama pada kedua sisi.</p>
                <div className="math-example"><span>Contoh</span><MathInline math="3x + 5 = 20" /><span>Kurangi 5 di kedua sisi, lalu bagi dengan 3.</span></div>
              </div>
            ) : mode === "tryout" ? (
              <div className="mode-content">
                <div className="exercise-heading"><div><span className="exercise-label">Contoh tryout · Matematika</span><h3>Simulasi per bab</h3></div><span className="timer-chip"><span />30 menit</span></div>
                <p className="lesson-line">Tryout per bab menampilkan satu soal di setiap layar dan memakai timer.</p>
                <div className="tryout-progress"><div className="tryout-progress__labels"><span>Isi simulasi</span><b>20 soal · 30 menit</b></div></div>
              </div>
            ) : (
              <div className="mode-content">
                <div className="exercise-heading"><div><span className="exercise-label">Latihan · Matematika</span><h3>Persamaan linear</h3></div><span className="exercise-time">Latihan aljabar</span></div>
                <p className="question-copy">Jika <MathInline math="3x + 5 = 20" />, berapa nilai <MathInline math="x" />?</p>
                <div className="answer-grid" role="group" aria-label="Pilih jawaban">
                  {answerOptions.map((option) => {
                    const isSelected = answer === option.id
                    const isCorrect = checked && option.id === "b"
                    const isIncorrect = checked && isSelected && option.id !== "b"
                    return <button key={option.id} type="button" className={`answer-option${isSelected ? " is-selected" : ""}${isCorrect ? " is-correct" : ""}${isIncorrect ? " is-incorrect" : ""}`} aria-pressed={isSelected} onClick={() => { setAnswer(option.id); setChecked(false) }}><span>{option.id.toUpperCase()}</span>{option.value}</button>
                  })}
                </div>
                <div className="exercise-bottom">
                  <span className={checked ? `answer-feedback ${answer === "b" ? "is-right" : "is-wrong"}` : "answer-feedback"} role="status">{checked ? answer === "b" ? "Jawaban benar. Lihat langkahnya di pembahasan." : "Belum tepat. Coba periksa kembali persamaannya." : "Pilih satu jawaban untuk melanjutkan."}</span>
                  <button className="check-answer" type="button" disabled={!answer} onClick={() => setChecked(true)}>Cek jawaban <Arrow /></button>
                </div>
              </div>
            )}
          </div>
          <div className="study-footnote"><span className="footnote-mark" />Materi, latihan, tryout, dan pembahasan dalam satu alur.</div>
        </section>
      </div>
    </div>
  )
}

function Hero({ mode, onModeChange }: { mode: StudyMode; onModeChange: (mode: StudyMode) => void }) {
  return (
    <section className="hero hero--split" aria-labelledby="hero-title">
      <div className="wrap">
        <div className="hero-text grid hero__grid">
          <div className="hero__text span-5">
            <p className="hero__kicker">Persiapan ujian SMA · Kelas X–XII</p>
            <h1 id="hero-title">Belajar satu bab. Pahami sampai tuntas.</h1>
            <p className="hero__lead">Baca materi, kerjakan soal per bab, lalu ukur kesiapan lewat tryout bertimer.</p>
            <div className="btn-row">
              <a className="btn btn--primary" href="/materi">Jelajahi materi <Arrow /></a>
              <a className="btn btn--secondary" href="#fitur">Lihat fitur <Arrow /></a>
            </div>
            <p className="hero-subjects">Matematika <span>·</span> Bahasa Indonesia <span>·</span> Bahasa Inggris <span>·</span> UTBK-SNBT</p>
          </div>
          <div className="hero__media span-6 start-7" role="group" aria-label="Pratinjau interaktif ruang belajar Triks">
            <PracticePreview mode={mode} onModeChange={onModeChange} />
          </div>
        </div>
      </div>
    </section>
  )
}

function LearningMoment() {
  return (
    <section className="section statement-section" id="alur-belajar" aria-labelledby="moment-title">
      <div className="wrap">
        <p className="section-index">01 / Cara Belajar</p>
        <h2 className="mo-la__type" id="moment-title">Dari konsep ke latihan, lalu ke simulasi.</h2>
        <div className="moment-bottom">
          <p className="mo-la__sub">Pilih satu bab. Pelajari konsepnya, kerjakan soalnya, dan tinjau jawabanmu secara bertahap.</p>
          <a className="link" href="/materi">Buka ruang materi <Arrow /></a>
        </div>
      </div>
    </section>
  )
}

export default function HomePage() {
  const [mode, setMode] = useState<StudyMode>("latihan")

  return (
    <div className="home-page">
      <Navbar onModeChange={setMode} />
      <main id="top">
        <Hero mode={mode} onModeChange={setMode} />
        <LearningMoment />
        <section className="section features-unified-section" id="fitur" aria-labelledby="features-title">
          <FeaturesWithPanel />
        </section>
      </main>
      <MotionFooter />
    </div>
  )
}
