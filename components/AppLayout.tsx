'use client'

import Link from 'next/link'
import { useState } from 'react'
import { AppSidebar } from './AppSidebar'

export function AppLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen">
      <div className="fixed inset-0 -z-10 app-bg" />

      <header className="sticky top-0 z-40 lg:hidden border-b border-ui-gold/10 bg-ui-bg/80 backdrop-blur">
        <div className="flex items-center gap-3 px-4 py-3">
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-ui-gold/20"
            aria-label="Ouvrir le menu"
            onClick={() => setSidebarOpen(true)}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5 text-ui-gold/70"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <Link href="/" className="min-w-0" onClick={() => setSidebarOpen(false)}>
            <div className="text-lg font-bold leading-tight text-ui-text truncate" style={{ fontFamily: 'Cinzel' }}>Au-delà de Nirn</div>
            <div className="text-sm text-ui-muted truncate">Campagne Elder Scrolls</div>
          </Link>
        </div>
      </header>

      <AppSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="lg:pl-[19rem]">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10 py-8">{children}</div>
      </main>
    </div>
  )
}

