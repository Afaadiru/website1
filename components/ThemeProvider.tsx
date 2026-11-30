"use client"

import { ThemeProvider as NextThemesProvider } from "next-themes"

/**
 * Menyimpan preferensi tema di localStorage dan menambahkan class `dark`
 * pada <html>, sehingga varian `dark:` Tailwind dan override CSS aktif.
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      {children}
    </NextThemesProvider>
  )
}
