"use client"

import { useEffect } from "react"
import "lenis/dist/lenis.css"
import Lenis from "lenis"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

/**
 * Lenis smooth scroll yang digerakkan oleh ticker GSAP.
 * ScrollTrigger membaca posisi dari event Lenis, jadi keduanya satu frame.
 *
 * Sengaja nonaktif saat `prefers-reduced-motion: reduce` dan hanya
 * menghaluskan wheel (touch tetap native agar nyaman di HP).
 */
export function SmoothScroll() {
  useEffect(() => {
    if (typeof window === "undefined") return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    gsap.registerPlugin(ScrollTrigger)

    const lenis = new Lenis({
      autoRaf: false,
      lerp: 0.1,
      wheelMultiplier: 1,
      smoothWheel: true,
      // Jangan campur gesture sentuh: pengguna HP tetap mendapat scroll native.
      syncTouch: false,
    })

    lenis.on("scroll", ScrollTrigger.update)

    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    const refresh = () => ScrollTrigger.refresh()
    const refreshTimer = window.setTimeout(refresh, 400)
    window.addEventListener("load", refresh)

    return () => {
      window.clearTimeout(refreshTimer)
      window.removeEventListener("load", refresh)
      gsap.ticker.remove(tick)
      gsap.ticker.lagSmoothing(500, 33)
      lenis.destroy()
    }
  }, [])

  return null
}
