"use client";

import * as React from "react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import katex from "katex";

function MathFormula({ math }: { math: string }) {
  const html = React.useMemo(() => {
    try {
      return katex.renderToString(math, { throwOnError: false });
    } catch {
      return math;
    }
  }, [math]);

  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

function Arrow() {
  return (
    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true" style={{ width: 12, height: 12, flexShrink: 0 }}>
      <path d="M1 6h8" stroke="currentColor" strokeWidth="1.2" fill="none" />
      <path d="M4.5 2.5 8 6l-3.5 3.5" stroke="currentColor" strokeWidth="1.2" fill="none" />
    </svg>
  );
}

interface FeatureItem {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  badge: string;
  actionText: string;
  actionHref: string;
}

const featureList: FeatureItem[] = [
  {
    id: "materi",
    number: "01",
    title: "Materi Terstruktur per Bab",
    shortDesc: "Pahami konsep inti dan rumus penting melalui penjelasan yang runut dan tidak bertele-tele.",
    badge: "Konsep Inti",
    actionText: "Buka Materi",
    actionHref: "/materi",
  },
  {
    id: "latihan",
    number: "02",
    title: "Bank Soal Interaktif",
    shortDesc: "Latihan soal per topik dengan umpan balik instan agar kamu langsung tahu letak kekeliruanmu.",
    badge: "Umpan Balik Instan",
    actionText: "Kerjakan Soal",
    actionHref: "/bank-soal",
  },
  {
    id: "tryout",
    number: "03",
    title: "Simulasi Tryout Bertimer",
    shortDesc: "Uji ketahanan dan kecepatan berpikir dengan simulasi ujian berstandar UTBK bertimer.",
    badge: "Simulasi Real-time",
    actionText: "Mulai Tryout",
    actionHref: "/tryout",
  },
  {
    id: "pembahasan",
    number: "04",
    title: "Pembahasan Langkah demi Langkah",
    shortDesc: "Pelajari metode penyelesaian sistematis dan trik efisien di setiap butir soal.",
    badge: "Metode & Trik",
    actionText: "Lihat Pembahasan",
    actionHref: "/bank-soal",
  },
  {
    id: "diktat",
    number: "05",
    title: "Diktat & Rangkuman Cepat",
    shortDesc: "Catatan rumus ringkas dan intisari materi untuk pengulangan cepat menjelang ujian.",
    badge: "Cheatsheet",
    actionText: "Baca Diktat",
    actionHref: "/diktat",
  },
  {
    id: "ranking",
    number: "06",
    title: "Peringkat & Evaluasi Kemampuan",
    shortDesc: "Pantau perkembangan skormu dan bandingkan pencapaian dengan ribuan pelajar lainnya.",
    badge: "Leaderboard",
    actionText: "Cek Peringkat",
    actionHref: "/ranking",
  },
];

// Interactive Preview Panels for each feature
function MateriPreview() {
  return (
    <div className="panel-card-body">
      <div className="panel-badge-row">
        <span className="panel-chip">Matematika SMA · Aljabar</span>
        <span className="panel-time">10 Menit Baca</span>
      </div>
      <h4 className="panel-title">Persamaan & Pertidaksamaan Linear</h4>
      <p className="panel-desc">
        Persamaan linear satu variabel memuat variabel berpangkat satu. Untuk menemukan himpunan penyelesaian, lakukan operasi ekuivalen pada kedua ruas.
      </p>

      <div className="panel-formula-box">
        <span className="panel-formula-label">Bentuk Umum</span>
        <div className="panel-formula-math">
          <MathFormula math="ax + b = 0 \quad (a \neq 0)" />
        </div>
      </div>

      <div className="panel-steps-mini">
        <div className="panel-step-item">
          <span className="step-num">1</span>
          <span>Kelompokkan suku bervariabel di satu ruas</span>
        </div>
        <div className="panel-step-item">
          <span className="step-num">2</span>
          <span>Bagi kedua ruas dengan koefisien variabel</span>
        </div>
      </div>
    </div>
  );
}

function LatihanPreview() {
  const [selected, setSelected] = useState<number | null>(1);
  const [submitted, setSubmitted] = useState(true);

  return (
    <div className="panel-card-body">
      <div className="panel-badge-row">
        <span className="panel-chip">Latihan Soal #4 · Aljabar</span>
        <span className="panel-score-badge">Level Sedang</span>
      </div>
      <h4 className="panel-title">Tentukan nilai variabel x</h4>
      <p className="panel-question-text">
        Jika <MathFormula math="4x - 7 = 2x + 9" />, berapa nilai dari <MathFormula math="x + 3" />?
      </p>

      <div className="panel-quiz-options">
        {[
          { id: 0, label: "A", val: "8" },
          { id: 1, label: "B", val: "11" },
          { id: 2, label: "C", val: "14" },
          { id: 3, label: "D", val: "17" },
        ].map((opt) => (
          <button
            key={opt.id}
            type="button"
            className={cn(
              "panel-quiz-btn",
              selected === opt.id && "is-selected",
              submitted && opt.id === 1 && "is-correct"
            )}
            onClick={() => {
              setSelected(opt.id);
              setSubmitted(true);
            }}
          >
            <span className="quiz-opt-letter">{opt.label}</span>
            <span className="quiz-opt-val">{opt.val}</span>
          </button>
        ))}
      </div>

      {submitted && (
        <div className="panel-alert-box is-success">
          <div className="alert-dot" />
          <span>Jawaban Benar! <MathFormula math="2x = 16 \implies x = 8" />, maka <MathFormula math="x + 3 = 11" />.</span>
        </div>
      )}
    </div>
  );
}

function TryoutPreview() {
  return (
    <div className="panel-card-body">
      <div className="panel-badge-row">
        <span className="panel-chip is-live">● Tryout UTBK SNBT</span>
        <span className="panel-timer">⏱ 24:18 Tersisa</span>
      </div>
      <h4 className="panel-title">Penalaran Matematika</h4>

      <div className="panel-progress-container">
        <div className="panel-progress-meta">
          <span>Progres Soal</span>
          <b>14 dari 20 Selesai (70%)</b>
        </div>
        <div className="panel-progress-track">
          <div className="panel-progress-fill" style={{ width: "70%" }} />
        </div>
      </div>

      <div className="panel-tryout-matrix">
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            className={cn(
              "tryout-grid-dot",
              i < 7 ? "is-answered" : i === 7 ? "is-current" : "is-pending"
            )}
          >
            {i + 1}
          </div>
        ))}
      </div>

      <div className="panel-stat-row">
        <div className="stat-pill"><b>14</b> Terjawab</div>
        <div className="stat-pill"><b>1</b> Ditandai Ragu</div>
        <div className="stat-pill"><b>5</b> Belum Dijawab</div>
      </div>
    </div>
  );
}

function PembahasanPreview() {
  return (
    <div className="panel-card-body">
      <div className="panel-badge-row">
        <span className="panel-chip">Pembahasan Detail</span>
        <span className="panel-tag-success">✓ Terverifikasi</span>
      </div>
      <h4 className="panel-title">Solusi Sistematis Soal Aljabar</h4>

      <div className="panel-solution-timeline">
        <div className="solution-timeline-step">
          <span className="timeline-badge">01</span>
          <div className="timeline-content">
            <b>Pindahkan suku bervariabel</b>
            <p>Kurangi kedua ruas dengan <MathFormula math="2x" />: <MathFormula math="4x - 2x - 7 = 9 \implies 2x - 7 = 9" /></p>
          </div>
        </div>

        <div className="solution-timeline-step">
          <span className="timeline-badge">02</span>
          <div className="timeline-content">
            <b>Isolasi variabel</b>
            <p>Tambahkan 7 ke kedua ruas: <MathFormula math="2x = 16 \implies x = 8" /></p>
          </div>
        </div>

        <div className="solution-timeline-step is-final">
          <span className="timeline-badge">03</span>
          <div className="timeline-content">
            <b>Hitung nilai yang ditanyakan</b>
            <p>Substitusikan nilai x ke <MathFormula math="x + 3 = 8 + 3 = 11" /></p>
          </div>
        </div>
      </div>
    </div>
  );
}

function DiktatPreview() {
  return (
    <div className="panel-card-body">
      <div className="panel-badge-row">
        <span className="panel-chip">Diktat Ringkas</span>
        <span className="panel-time">Format Catatan Kunci</span>
      </div>
      <h4 className="panel-title">Rangkuman Cepat Persiapan Ujian</h4>

      <div className="panel-notes-list">
        <div className="panel-note-entry">
          <b>Metode Substitusi & Eliminasi</b>
          <span>Gunakan eliminasi jika koefisien mudah disamakan, gunakan substitusi bila ada variabel berkoefisien satu.</span>
        </div>
        <div className="panel-note-entry">
          <b>Diskriminan Persamaan Kuadrat</b>
          <span><MathFormula math="D = b^2 - 4ac" />. Bila <MathFormula math="D > 0" /> memiliki 2 akar riil berbeda, bila <MathFormula math="D = 0" /> akar kembar.</span>
        </div>
        <div className="panel-note-entry">
          <b>Rumus Jumlah & Kali Akar</b>
          <span><MathFormula math="x_1 + x_2 = -b/a" /> dan <MathFormula math="x_1 \cdot x_2 = c/a" />.</span>
        </div>
      </div>
    </div>
  );
}

function RankingPreview() {
  return (
    <div className="panel-card-body">
      <div className="panel-badge-row">
        <span className="panel-chip">Papan Peringkat Tryout Nasional</span>
        <span className="panel-score-badge">Minggu Ini</span>
      </div>
      <h4 className="panel-title">Peserta dengan Skor Tertinggi</h4>

      <div className="panel-leaderboard">
        {[
          { rank: "01", name: "Ahmad Rizky", school: "SMAN 8 Jakarta", score: "845" },
          { rank: "02", name: "Nadia Safitri", school: "SMAN 3 Bandung", score: "820" },
          { rank: "03", name: "Dimas Pratama", school: "SMAN 1 Yogyakarta", score: "810" },
          { rank: "04", name: "Kamu (Siswa Triks)", school: "SMAN 1 Surabaya", score: "785", isMe: true },
        ].map((item, idx) => (
          <div key={idx} className={cn("leaderboard-row", item.isMe && "is-me")}>
            <span className="leaderboard-rank">{item.rank}</span>
            <div className="leaderboard-info">
              <b>{item.name}</b>
              <small>{item.school}</small>
            </div>
            <span className="leaderboard-score">{item.score}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function FeaturesWithPanel() {
  const [activeTab, setActiveTab] = useState(0);
  const activeFeature = featureList[activeTab];

  return (
    <div className="features-panel-wrapper">
      <div className="wrap">
        {/* Section Header */}
        <div className="features-header-row">
          <div>
            <span className="section-index">02 / Fitur Platform</span>
            <h2 className="features-main-title">
              Belajar terarah. Latihan terukur. Pahami sampai tuntas.
            </h2>
          </div>
          <p className="features-main-sub">
            Semua tahapan belajar dirancang dalam satu alur terpadu. Dari pemahaman konsep hingga simulasi ujian bertimer.
          </p>
        </div>

        {/* Two-Column Features Layout */}
        <div className="features-dual-grid">
          {/* Left Column: Interactive Feature List */}
          <div className="features-item-list" role="tablist" aria-label="Daftar Fitur">
            {featureList.map((item, index) => {
              const isActive = activeTab === index;
              return (
                <button
                  key={item.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  className={cn("feature-interactive-row", isActive && "is-active")}
                  onClick={() => setActiveTab(index)}
                  onMouseEnter={() => setActiveTab(index)}
                >
                  <span className="feature-row-num">{item.number}</span>
                  <div className="feature-row-text">
                    <div className="feature-row-top">
                      <strong className="feature-row-title">{item.title}</strong>
                      <span className="feature-row-badge">{item.badge}</span>
                    </div>
                    <p className="feature-row-desc">{item.shortDesc}</p>
                  </div>
                  <div className="feature-row-arrow">
                    <Arrow />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Dynamic Preview Screen */}
          <div className="features-screen-column">
            <div className="features-screen-panel">
              <div className="screen-panel-topbar">
                <div className="screen-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="screen-title">triks / {activeFeature.id}</span>
                <span className="screen-status">Pratinjau Nyata</span>
              </div>

              <div className="screen-panel-body">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="screen-content-switch"
                  >
                    {activeTab === 0 && <MateriPreview />}
                    {activeTab === 1 && <LatihanPreview />}
                    {activeTab === 2 && <TryoutPreview />}
                    {activeTab === 3 && <PembahasanPreview />}
                    {activeTab === 4 && <DiktatPreview />}
                    {activeTab === 5 && <RankingPreview />}
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="screen-panel-footer">
                <span className="screen-footer-note">
                  Fitur tersedia untuk semua topik persiapan ujian SMA & UTBK
                </span>
                <a href={activeFeature.actionHref} className="screen-action-btn">
                  {activeFeature.actionText} <Arrow />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
