"use client"

import { SectionError } from "@/components/learning/section-error"

export default function BankSoalDetailError({ reset }: { error: Error; reset: () => void }) {
  return (
    <SectionError
      title="Latihan gagal dimuat"
      message="Bab ini tidak dapat dibuka saat ini. Coba lagi; progres belajar tetap tersimpan di perangkat."
      reset={reset}
    />
  )
}
