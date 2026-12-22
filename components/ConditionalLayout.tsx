'use client'

import { usePathname } from 'next/navigation'
import { AppLayout } from './AppLayout'

export function ConditionalLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? ''

  // Le créateur de personnage occupe toute la page, sans le menu du site.
  if (pathname.startsWith('/creation-kit')) {
    return <div className="app-bg min-h-screen">{children}</div>
  }

  return <AppLayout>{children}</AppLayout>
}
