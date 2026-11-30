"use client"

import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import { Menu, X, BookOpen, ListChecks, Timer, WifiOff } from "lucide-react"
import { useTheme } from "next-themes"
import katex from "katex";
import FeaturesWithPanel from "@/components/ui/features-with-panel";
import MotionFooter from "@/components/ui/motion-footer";
import { UserMenu } from "@/components/UserMenu";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useUserPoints } from "@/hooks/useUserPoints";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { isHomePath } from "@/lib/nav";
import { SmoothScroll } from "@/components/SmoothScroll";
import SplitText from "@/components/react-bits/SplitText/SplitText";
import CountUp from "@/components/react-bits/CountUp/CountUp";
import ShinyText from "@/components/react-bits/ShinyText/ShinyText";
import Magnet from "@/components/react-bits/Magnet/Magnet";
import SpotlightCard from "@/components/react-bits/SpotlightCard/SpotlightCard";
import ScrollVelocity from "@/components/react-bits/ScrollVelocity/ScrollVelocity";
import AnimatedContent from "@/components/react-bits/AnimatedContent/AnimatedContent";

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

const heroStats = [
  { value: 5, suffix: "", label: "Mata pelajaran" },
  { value: 20, suffix: "", label: "Soal per tryout" },
  { value: 30, suffix: " mnt", label: "Simulasi" },
  { value: 100, suffix: "%", label: "Bisa offline" },
]

const learningSteps = [
  {
    icon: <BookOpen size={20} aria-hidden="true" />,
    title: "Baca & pahami",
    body: "Materi ringkas per bab, lengkap dengan rangkuman dan rumus kunci yang mudah diulang.",
  },
  {
    icon: <ListChecks size={20} aria-hidden="true" />,
    title: "Latih per bab",
    body: "Kerjakan bank soal dengan umpan balik instan, lalu baca pembahasan langkah demi langkah.",
  },
  {
    icon: <Timer size={20} aria-hidden="true" />,
    title: "Ukur kesiapan",
    body: "Simulasi tryout bertimer 30 menit. Hasil tersimpan otomatis dan ikut papan peringkat.",
  },
]

const subjects = [
  "Matematika",
  "Bahasa Indonesia",
  "Bahasa Inggris",
  "Penalaran Umum",
  "Literasi",
  "UTBK-SNBT",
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
        <div className="window-dots" aria-hidden="true"><i /><i /><i /></div>
        <span>triks / ruang-belajar</span>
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

function Hero({ mode, onModeChange, reduceMotion }: { mode: StudyMode; onModeChange: (mode: StudyMode) => void; reduceMotion: boolean }) {
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === "dark"

  return (
    <section className="hero hero--split study-hero">
      <div className="study-hero__aura" aria-hidden="true" />
      <div className="wrap">
        <div className="study-hero__grid">
          <div className="study-hero__copy">
            <span className="study-kicker-pill">
              <ShinyText
                text="Persiapan ujian SMA · Kelas X–XII"
                className="study-kicker"
                speed={5}
                trigger="loop"
                color={isDark ? "#93b4ff" : "#002fa7"}
                shineColor={isDark ? "#dbe7ff" : "#7aa2ff"}
              />
            </span>

            {reduceMotion ? (
              <h1 className="study-title">Belajar satu bab. Pahami sampai tuntas.</h1>
            ) : (
              <SplitText
                text="Belajar satu bab. Pahami sampai tuntas."
                tag="h1"
                className="study-title"
                splitType="words"
                effect="rise"
                trigger="load"
                delay={55}
                duration={0.9}
                mask
                textAlign="left"
              />
            )}

            <p className="study-lead">Baca materi, kerjakan soal per bab, lalu ukur kesiapan lewat tryout bertimer.</p>

            <div className="study-cta">
              <Magnet padding={38} magnetStrength={26} disabled={reduceMotion}>
                <a className="btn btn--primary study-btn" href="/materi">Jelajahi materi <Arrow /></a>
              </Magnet>
              <a className="btn btn--secondary study-btn study-btn--ghost" href="#fitur">Lihat fitur <Arrow /></a>
            </div>

            <div className="study-stats" aria-label="Ringkasan cakupan belajar">
              {heroStats.map((stat) => (
                <div className="study-stat" key={stat.label}>
                  <span className="study-stat__num">
                    <CountUp to={stat.value} suffix={stat.suffix} duration={reduceMotion ? 0 : 1.2} />
                  </span>
                  <span className="study-stat__label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="study-hero__media">
            <SpotlightCard
              className="study-preview-card !p-2 sm:!p-3"
              theme={isDark ? "dark" : "light"}
              spotlightColor={isDark ? "rgba(147,180,255,0.3)" : "rgba(0,47,167,0.28)"}
              spotlightSize={300}
              intensity={0.22}
            >
              <PracticePreview mode={mode} onModeChange={onModeChange} />
            </SpotlightCard>
            <span className="study-float study-float--points">+10 poin belajar</span>
            <span className="study-float study-float--offline"><WifiOff size={12} aria-hidden="true" /> Bisa offline</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function SubjectMarquee() {
  return (
    <div className="study-marquee" aria-label="Mata pelajaran yang tersedia">
      <ScrollVelocity
        texts={subjects}
        velocity={38}
        numCopies={4}
        className="study-marquee__item"
        separator={<span className="study-marquee__dot" aria-hidden="true">✦</span>}
        gap={18}
        fadeEdges
      />
    </div>
  )
}

function Reveal({
  children,
  className,
  delay = 0,
  distance = 26,
  duration = 0.6,
  threshold = 0.15,
  reduceMotion,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
  distance?: number
  duration?: number
  threshold?: number
  reduceMotion: boolean
}) {
  if (reduceMotion) return <div className={className}>{children}</div>
  return (
    <AnimatedContent
      className={className}
      distance={distance}
      duration={duration}
      delay={delay}
      threshold={threshold}
    >
      {children}
    </AnimatedContent>
  )
}

function HowItWorks({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <section className="study-steps-section" id="alur-belajar" aria-labelledby="moment-title">
      <div className="wrap">
        <Reveal className="study-section-head" distance={28} duration={0.7} threshold={0.2} reduceMotion={reduceMotion}>
          <p className="section-index">01 / Cara belajar</p>
          <h2 id="moment-title" className="study-section-title">Dari konsep ke latihan, lalu ke simulasi.</h2>
          <p className="study-section-sub">Pilih satu bab. Pelajari konsepnya, kerjakan soalnya, dan tinjau jawabanmu secara bertahap.</p>
        </Reveal>

        <div className="study-steps">
          {learningSteps.map((step, index) => (
            <Reveal
              key={step.title}
              className="study-step-wrap"
              delay={index * 0.08}
              reduceMotion={reduceMotion}
            >
              <article className="study-step">
                <span className="study-step__icon">{step.icon}</span>
                <span className="study-step__num">{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="study-step-note" distance={20} threshold={0.1} reduceMotion={reduceMotion}>
          <span className="study-step-note__dot" aria-hidden="true" />
          Semua progres tersimpan lokal lebih dulu — belajar tetap jalan saat sinyal putus, lalu tersinkron otomatis.
        </Reveal>
      </div>
    </section>
  )
}

export default function HomePage() {
  const [mode, setMode] = useState<StudyMode>("latihan")
  const reduceMotion = usePrefersReducedMotion()

  return (
    <div className="home-page">
      <SmoothScroll />
      <Navbar onModeChange={setMode} />
      <main id="top">
        <Hero mode={mode} onModeChange={setMode} reduceMotion={reduceMotion} />
        <SubjectMarquee />
        <HowItWorks reduceMotion={reduceMotion} />
        <section className="section features-unified-section" id="fitur" aria-labelledby="features-title">
          <FeaturesWithPanel />
        </section>
      </main>
      <MotionFooter />
    </div>
  )
}
