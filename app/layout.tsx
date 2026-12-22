import type { Metadata } from 'next'
import './globals.css'
import { ConditionalLayout } from '@/components/ConditionalLayout'

export const metadata: Metadata = {
  title: { default: 'Au-delà de Nirn, campagne Elder Scrolls', template: '%s, Au-delà de Nirn' },
  description:
    'Une campagne de jeu de rôle dans l’univers des Elder Scrolls : règles légères, 15 scénarios, 45 PNJ et un créateur de personnage.'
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
