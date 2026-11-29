"use client"

import { createContext, useContext, useEffect, useState } from "react"
import { SessionProvider } from "next-auth/react"
import { OfflineBanner } from "@/components/OfflineBanner"
import { useNetworkStatus } from "@/hooks/useNetworkStatus"
import { getMeta, setMeta } from "@/lib/db"
import { flushOutbox } from "@/lib/sync-queue"

type PwaContextValue = {
  dataSaver: boolean
  setDataSaver: (next: boolean) => void
}

const PwaContext = createContext<PwaContextValue>({
  dataSaver: false,
  setDataSaver: () => {},
})

export function usePwaSettings() {
  return useContext(PwaContext)
}

export function PwaProvider({ children }: { children: React.ReactNode }) {
  const { isOnline, saveData } = useNetworkStatus()
  const [dataSaver, setDataSaverState] = useState(false)

  useEffect(() => {
    void getMeta<boolean>("dataSaver", saveData).then((val) => {
      setDataSaverState(val)
    })
  }, [saveData])

  const setDataSaver = (next: boolean) => {
    setDataSaverState(next)
    void setMeta("dataSaver", next)
  }

  // Registrasi Service Worker & listener pesan Background Sync
  useEffect(() => {
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) return

    navigator.serviceWorker
      .register("/sw.js", { scope: "/" })
      .catch(() => {
        // Abaikan jika SW gagal registrasi pada mode non-HTTPS selain localhost
      })

    const onMessage = (event: MessageEvent) => {
      if (event.data?.type === "TRIKS_FLUSH_OUTBOX") {
        void flushOutbox()
      }
    }
    navigator.serviceWorker.addEventListener("message", onMessage)
    return () => {
      navigator.serviceWorker.removeEventListener("message", onMessage)
    }
  }, [])

  // Auto-flush outbox saat aplikasi mendeteksi koneksi kembali online
  useEffect(() => {
    if (isOnline) {
      void flushOutbox()
    }
  }, [isOnline])

  return (
    <SessionProvider refetchOnWindowFocus={false}>
      <PwaContext.Provider value={{ dataSaver, setDataSaver }}>
        <OfflineBanner dataSaver={dataSaver} onToggleDataSaver={setDataSaver} />
        {children}
      </PwaContext.Provider>
    </SessionProvider>
  )
}
