'use client'

import { usePathname } from 'next/navigation'
import { AppLayout } from './AppLayout'

export function ConditionalLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? ''

  if (pathname.startsWith('/creation-kit')) {
    return (
      <div className="h-screen flex flex-col overflow-hidden app-bg">
        <div className="flex-1 flex flex-col min-h-0 w-full overflow-hidden">
          {children}
        </div>
      </div>
    )
  }

  return <AppLayout>{children}</AppLayout>
}
