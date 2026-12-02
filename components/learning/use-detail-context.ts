"use client"

import { useEffect, useState } from "react"
import { resolveDetailContext, type DetailContext, type Section } from "@/lib/learning-routes"

export type DetailContextState = {
  ready: boolean
  context: DetailContext | null
}

/**
 * Membaca konteks detail dari URL browser, bukan dari flight data HTML.
 * Ini yang membuat satu shell offline dapat melayani bab mana pun.
 */
export function useDetailContext(section: Section): DetailContextState {
  const [state, setState] = useState<DetailContextState>({ ready: false, context: null })

  useEffect(() => {
    const segments = window.location.pathname.split("/").filter(Boolean)
    const courseId = decodeURIComponent(segments[1] || "")
    const chapterSlug = decodeURIComponent(segments[2] || "")
    setState({
      ready: true,
      context: resolveDetailContext(section, courseId, chapterSlug, window.location.search),
    })
  }, [section])

  return state
}
