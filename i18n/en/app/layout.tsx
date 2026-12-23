import type { Metadata } from 'next'
import './globals.css'
import { ConditionalLayout } from '@/components/ConditionalLayout'

export const metadata: Metadata = {
  title: { default: 'Beyond Nirn, an Elder Scrolls Campaign', template: '%s, Beyond Nirn' },
  description: 'A tabletop roleplaying campaign in fifteen scenarios, set in the world of The Elder Scrolls. A group of escaped prisoners learns that a faction is secretly rebuilding an ancient weapon, and that the means to stop it lies on the moon.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ConditionalLayout>{children}</ConditionalLayout>
      </body>
    </html>
  )
}
