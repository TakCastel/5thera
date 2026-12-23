import type { Metadata } from 'next'
import './globals.css'
import { ConditionalLayout } from '@/components/ConditionalLayout'

export const metadata: Metadata = {
  title: { default: 'Au-delà de Nirn, campagne Elder Scrolls', template: '%s, Au-delà de Nirn' },
  description: 'Ce soir, vous dormez en prison. Un jour, vous marcherez sur la lune. Une campagne de jeu de rôle dans l’univers des Elder Scrolls.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <ConditionalLayout>{children}</ConditionalLayout>
      </body>
    </html>
  )
}
