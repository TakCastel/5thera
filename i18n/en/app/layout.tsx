import type { Metadata } from 'next'
import './globals.css'
import { ConditionalLayout } from '@/components/ConditionalLayout'

export const metadata: Metadata = {
  title: { default: 'Beyond Nirn, an Elder Scrolls campaign', template: '%s | Beyond Nirn' },
  description: 'A tabletop roleplaying campaign set in the world of Skyrim. Your characters break out of a mountain prison, and their escape will take them all the way to the great red moon.'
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
