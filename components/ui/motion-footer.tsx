"use client";

import * as React from "react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

function Arrow() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.2">
      <path d="M1 6h8" />
      <path d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  );
}

export default function MotionFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer ref={footerRef} className="triks-motion-footer" id="footer-section">
      {/* Background Decorator: Subtle Grid & Watermark */}
      <div className="footer-decor-grid" aria-hidden="true" />
      <div className="footer-giant-watermark" aria-hidden="true">
        TRIKS
      </div>

      <div className="wrap footer-content-wrap">
        {/* Main CTA Block */}
        <div className={cn("footer-cta-block", isVisible && "is-revealed")}>
          <span className="footer-cta-kicker">Mulai Sekarang</span>
          <h2 className="footer-cta-heading">
            Siapkan ujian berikutnya bersama Triks.
          </h2>
          <p className="footer-cta-lead">
            Pelajari materi per bab, asah kemampuan lewat bank soal interaktif, dan uji kesiapan dengan simulasi tryout bertimer.
          </p>
          <div className="footer-cta-actions">
            <a href="/materi" className="btn-footer-primary">
              Mulai Belajar Sekarang <Arrow />
            </a>
            <a href="/tryout" className="btn-footer-secondary">
              Lihat Tryout Bertimer <Arrow />
            </a>
          </div>
        </div>

        {/* Bottom Legal & Navigation */}
        <div className="footer-divider-hairline" />

        <div className="footer-bottom-grid">
          <div className="footer-brand-side">
            <a href="#top" className="footer-brand-link" aria-label="Triks Beranda">
              <span className="mark" data-mark="stack" aria-hidden="true" />
              <span>Triks</span>
            </a>
            <p className="footer-tagline">
              Platform persiapan ujian mandiri terstruktur untuk siswa SMA dan pejuang UTBK.
            </p>
          </div>

          <div className="footer-nav-side">
            <div className="footer-nav-group">
              <span className="footer-nav-title">Menu Belajar</span>
              <nav aria-label="Navigasi footer">
                <a href="/materi">Materi Lengkap</a>
                <a href="/bank-soal">Bank Soal</a>
                <a href="/tryout">Simulasi Tryout</a>
                <a href="/diktat">Diktat Ringkas</a>
                <a href="/ranking">Peringkat</a>
              </nav>
            </div>
          </div>
        </div>

        <div className="footer-sub-bar">
          <span className="footer-copyright">
            © 2026 Triks. Seluruh hak cipta dilindungi.
          </span>
          <button
            type="button"
            className="footer-top-btn"
            onClick={scrollToTop}
            aria-label="Kembali ke atas halaman"
          >
            <span>Kembali ke Atas</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 15l-6-6-6 6" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
}
