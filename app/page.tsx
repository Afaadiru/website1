"use client"

import { useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import { BookOpen, Menu, PencilLine, Trophy, X } from "lucide-react"
import katex from "katex"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SmoothScroll } from "@/components/SmoothScroll"
import { UserMenu } from "@/components/UserMenu"
import { ThemeToggle } from "@/components/ThemeToggle"
import { useUserPoints } from "@/hooks/useUserPoints"
import { isHomePath } from "@/lib/nav"
import { courses } from "@/lib/catalog"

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

const learningSteps = [
  {
    title: "Baca & pahami",
    body: "Materi ringkas per bab, lengkap dengan rangkuman dan rumus kunci yang mudah diulang.",
  },
  {
    title: "Latih per bab",
    body: "Kerjakan bank soal dengan umpan balik instan, lalu baca pembahasan langkah demi langkah.",
  },
  {
    title: "Ukur kesiapan",
    body: "Simulasi tryout bertimer 30 menit. Hasil tersimpan otomatis dan ikut papan peringkat.",
  },
]

const TOTAL_CHAPTERS = courses.reduce((sum, course) => sum + course.chapters.length, 0)
const TOTAL_QUESTIONS = TOTAL_CHAPTERS * 20
const SUBJECT_COUNT = courses.length
const formattedQuestions = new Intl.NumberFormat("id-ID").format(TOTAL_QUESTIONS)
const stepIcons = [BookOpen, PencilLine, Trophy]

function Arrow() {
  return (
    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path className="m-arrow__stem" d="M1 6h8" />
      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  )
}

function MathInline({ math }: { math: string }) {
  return (
    <span
      className="home-math"
      dangerouslySetInnerHTML={{ __html: katex.renderToString(math, { throwOnError: false }) }}
    />
  )
}

function Navbar({ onModeChange }: { onModeChange: (mode: StudyMode) => void }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const isHomePage = isHomePath(usePathname())
  const { addPoints } = useUserPoints()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className={`nav nav--centre${menuOpen ? " is-open" : ""}${scrolled ? " is-scrolled" : ""}`}>
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">Lompat ke konten</a>
        <a className="nav__logo" href="#top" aria-label="Triks, beranda">
          <span className="mark" data-mark="triks" aria-hidden="true" />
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
        <span className="window-dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="window-title">triks / ruang-belajar</span>
        <span className="window-account">Contoh</span>
      </div>
      <div className="study-layout">
        <aside className="study-sidebar" aria-label="Menu belajar">
          <a className="side-brand" href="#top"><span className="mark" data-mark="triks" aria-hidden="true" />Triks</a>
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

function ExamSheet() {
  return (
    <figure className="lp-exam" aria-label="Contoh soal latihan matematika">
      <div className="lp-exam__top">
        <span>Latihan, Matematika</span>
        <span>Soal 01 / 20</span>
      </div>
      <p className="lp-exam__prompt">
        Jika <MathInline math="3x + 5 = 20" />, berapa nilai <MathInline math="x" />?
      </p>
      <div className="lp-exam__options">
        {answerOptions.map((option) => (
          <div key={option.id} className={`lp-exam__option${option.id === "b" ? " is-correct" : ""}`}>
            <span>{option.id.toUpperCase()}</span>
            {option.value}
          </div>
        ))}
      </div>
      <div className="lp-exam__foot">
        <span>Persamaan linear</span>
        <span>Jawaban: B</span>
      </div>
    </figure>
  )
}

function Hero() {
  return (
    <section className="lp-hero" aria-labelledby="lp-title">
      <div className="lp-wrap">
        <div className="lp-hero__copy">
          <p className="lp-kicker">Persiapan ujian SMA, kelas X–XII</p>
          <h1 id="lp-title">
            <span>Belajar satu bab.</span>
            <span>Pahami sampai tuntas.</span>
          </h1>
          <p className="lp-hero__lead">
            Materi ringkas, bank soal, dan tryout bertimer untuk persiapan ujian.
            Progres tersimpan di perangkat, jadi belajar tetap berjalan saat sinyal putus.
          </p>
          <div className="lp-actions">
            <a className="btn btn--primary lp-btn" href="/materi">Mulai belajar <Arrow /></a>
            <a className="lp-link" href="#cara-belajar">Lihat cara belajar</a>
          </div>
          <p className="lp-fact">Untuk kelas X–XII, Kurikulum Merdeka dan UTBK–SNBT.</p>
        </div>
        <ExamSheet />
      </div>
    </section>
  )
}

function AppSection({ mode, onModeChange }: { mode: StudyMode; onModeChange: (mode: StudyMode) => void }) {
  return (
    <section className="lp-section lp-app" id="produk" aria-labelledby="lp-app-title">
      <div className="lp-wrap">
        <header className="lp-head">
          <p className="lp-kicker">Ruang belajar</p>
          <h2 id="lp-app-title">Materi, latihan, dan tryout dalam satu jendela.</h2>
          <p>Pilih bab, kerjakan soal, lalu tinjau jawabanmu tanpa berpindah aplikasi.</p>
        </header>
        <div className="lp-app__frame">
          <PracticePreview mode={mode} onModeChange={onModeChange} />
        </div>
        <ul className="lp-app__mobile" aria-label="Fitur ruang belajar">
          <li>
            <span className="lp-app__mobile-icon" aria-hidden="true"><BookOpen size={18} strokeWidth={1.75} /></span>
            Materi ringkas per bab
          </li>
          <li>
            <span className="lp-app__mobile-icon" aria-hidden="true"><PencilLine size={18} strokeWidth={1.75} /></span>
            Bank soal dengan pembahasan
          </li>
          <li>
            <span className="lp-app__mobile-icon" aria-hidden="true"><Trophy size={18} strokeWidth={1.75} /></span>
            Tryout bertimer 30 menit
          </li>
        </ul>
      </div>
    </section>
  )
}

function Steps() {
  return (
    <section className="lp-section lp-steps" id="cara-belajar" aria-labelledby="lp-steps-title">
      <div className="lp-wrap">
        <header className="lp-head">
          <p className="lp-kicker">Cara belajar</p>
          <h2 id="lp-steps-title">Satu alur, tiga langkah.</h2>
        </header>
        <div className="lp-steps__grid">
          {learningSteps.map((step, index) => {
            const Icon = stepIcons[index]
            return (
              <article className="lp-step" key={step.title}>
                <span className="lp-step__icon"><Icon size={28} strokeWidth={1.75} aria-hidden="true" /></span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Closing() {
  return (
    <footer className="lp-close" id="mulai">
      <div className="lp-wrap lp-close__inner">
        <div className="lp-close__main">
          <h2>Siapkan ujian berikutnya, satu bab setiap hari.</h2>
          <p>Mulai dari materi, latih per bab, lalu ukur kesiapan dengan tryout bertimer.</p>
          <p className="lp-social-proof">
            <span className="lp-social-proof__count" data-value={TOTAL_QUESTIONS}>{formattedQuestions}</span>
            <span>+ soal · {SUBJECT_COUNT} mata pelajaran · Gratis</span>
          </p>
          <a className="btn btn--primary lp-btn lp-cta" href="/materi">Mulai belajar <Arrow /></a>
        </div>
        <div className="lp-close__foot">
          <div className="lp-close__brand">
            <a href="/" className="lp-close__logo">
              <span className="mark" data-mark="triks" aria-hidden="true" />
              Triks
            </a>
            <p>Belajar satu bab. Pahami sampai tuntas.</p>
          </div>
          <nav aria-label="Navigasi footer">
            <a href="/materi">Materi</a>
            <a href="/diktat">Diktat</a>
            <a href="/bank-soal">Bank soal</a>
            <a href="/tryout">Tryout</a>
            <a href="/ranking">Peringkat</a>
            <a href="/masuk">Masuk</a>
            <a href="#">Kebijakan Privasi</a>
            <a href="#">Hubungi Kami</a>
          </nav>
          <div className="lp-close__legal">
            <span>© 2026 Triks</span>
            <span>Platform persiapan ujian SMA</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default function HomePage() {
  const [mode, setMode] = useState<StudyMode>("latihan")
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window === "undefined") return
    const root = rootRef.current
    if (!root) return

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReduced) return

    gsap.registerPlugin(ScrollTrigger)

    const triggers: ScrollTrigger[] = []
    let cancelled = false
    let refreshFrame = 0

    const context = gsap.context(() => {
      const q = gsap.utils.selector(root)
      const sectionTargets = q(".lp-section") as HTMLElement[]
      const heroCopy = root.querySelector<HTMLElement>(".lp-hero__copy")
      const close = root.querySelector<HTMLElement>(".lp-close")
      const exam = root.querySelector<HTMLElement>(".lp-exam")
      const counterEl = root.querySelector<HTMLElement>(".lp-social-proof__count")
      const stepGrid = root.querySelector<HTMLElement>(".lp-steps__grid")
      const steps = q(".lp-step") as HTMLElement[]

      // 2) Fade + slide per section (stagger internal 0.12s).
      for (const section of sectionTargets) {
        const isSteps = section.classList.contains("lp-steps")
        const inner = isSteps
          ? [section.querySelector<HTMLElement>(".lp-head")].filter(Boolean)
          : [
              section.querySelector<HTMLElement>(".lp-head"),
              section.querySelector<HTMLElement>(".lp-app__frame"),
            ].filter(Boolean)

        gsap.set(section, { opacity: 0, y: 40 })
        if (inner.length) gsap.set(inner, { opacity: 0, y: 24 })

        triggers.push(
          ScrollTrigger.create({
            trigger: section,
            start: "top 85%",
            once: true,
            onEnter: () => {
              const timeline = gsap.timeline()
              timeline.to(section, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }, 0)
              if (inner.length) {
                timeline.to(
                  inner,
                  { opacity: 1, y: 0, duration: 0.7, ease: "power2.out", stagger: 0.12 },
                  0.08
                )
              }
            },
          })
        )
      }

      // Hero copy: ScrollTrigger, one-shot.
      if (heroCopy) {
        gsap.set(heroCopy, { opacity: 0, y: 40 })
        triggers.push(
          ScrollTrigger.create({
            trigger: heroCopy,
            start: "top 85%",
            once: true,
            onEnter: () => {
              gsap.to(heroCopy, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" })
            },
          })
        )
      }

      // Closing CTA/footer: ScrollTrigger, one-shot.
      if (close) {
        gsap.set(close, { opacity: 0, y: 40 })
        triggers.push(
          ScrollTrigger.create({
            trigger: close,
            start: "top 85%",
            once: true,
            onEnter: () => {
              gsap.to(close, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" })
            },
          })
        )
      }

      // 3) Hero exam card: load animation, delay 0.3s (ends ~0.2s after hero copy).
      if (exam) {
        gsap.set(exam, { opacity: 0, y: 24, scale: 0.97 })
        gsap.to(exam, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          ease: "power2.out",
          delay: 0.3,
        })
      }

      // 4) Social proof counter: 0 → 1460, once on viewport.
      if (counterEl) {
        const target = Number(counterEl.dataset.value || TOTAL_QUESTIONS)
        const formatted = new Intl.NumberFormat("id-ID")
        const value = { current: 0 }
        counterEl.textContent = "0"
        triggers.push(
          ScrollTrigger.create({
            trigger: counterEl,
            start: "top 85%",
            once: true,
            onEnter: () => {
              gsap.to(value, {
                current: target,
                duration: 1.4,
                ease: "power1.out",
                onUpdate: () => {
                  counterEl.textContent = formatted.format(Math.round(value.current))
                },
              })
            },
          })
        )
      }

      // 5) Three steps: stagger 0.15s.
      if (stepGrid && steps.length) {
        gsap.set(steps, { opacity: 0, y: 32 })
        triggers.push(
          ScrollTrigger.create({
            trigger: stepGrid,
            start: "top 85%",
            once: true,
            onEnter: () => {
              gsap.to(steps, {
                opacity: 1,
                y: 0,
                duration: 0.6,
                ease: "power2.out",
                stagger: 0.15,
              })
            },
          })
        )
      }
    }, root)

    // Refresh after fonts/layout ready, not directly at mount.
    const refresh = () => {
      if (cancelled) return
      ScrollTrigger.refresh()
    }
    const scheduleRefresh = () => {
      if (cancelled) return
      window.cancelAnimationFrame(refreshFrame)
      refreshFrame = window.requestAnimationFrame(refresh)
    }
    const onLoad = () => scheduleRefresh()
    if (document.readyState === "complete") {
      scheduleRefresh()
    } else {
      window.addEventListener("load", onLoad, { once: true })
    }
    if (document.fonts && document.fonts.ready) {
      void document.fonts.ready.then(scheduleRefresh).catch(() => {})
    }

    return () => {
      cancelled = true
      window.cancelAnimationFrame(refreshFrame)
      window.removeEventListener("load", onLoad)
      triggers.forEach((trigger) => trigger.kill())
      context.revert()
    }
  }, [])

  return (
    <div className="landing" ref={rootRef}>
      <SmoothScroll />
      <Navbar onModeChange={setMode} />
      <main id="top">
        <Hero />
        <AppSection mode={mode} onModeChange={setMode} />
        <Steps />
      </main>
      <Closing />
    </div>
  )
}
