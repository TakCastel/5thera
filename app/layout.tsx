import type { Metadata } from 'next'
import './globals.css'
import { AppLayout } from '@/components/AppLayout'

export const metadata: Metadata = {
  title: 'Beyond Nirn - Campaign Guide',
  description: 'Campaign Guide for The Elder Scrolls - Beyond Nirn',
  icons: [{ rel: 'icon', url: '/favicon.ico' }]
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body>
        <AppLayout>{children}</AppLayout>
      </body>
    </html>
  )
}

