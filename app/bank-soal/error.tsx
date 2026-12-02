"use client"

import { SectionError } from "@/components/learning/section-error"

export default function BankSoalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <SectionError
      title="Bank soal gagal dimuat"
      message="Terjadi gangguan saat membuka bank soal, biasanya karena cache offline lama. Coba lagi; progres belajar tetap tersimpan di perangkat."
      reset={reset}
    />
  )
}
