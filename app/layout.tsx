import type { Metadata } from 'next'
import './globals.css'
import { ConditionalLayout } from '@/components/ConditionalLayout'

export const metadata: Metadata = {
  title: { default: 'Au-delà de Nirn, campagne Elder Scrolls', template: '%s, Au-delà de Nirn' },
  description: 'Une campagne de jeu de rôle en quinze scénarios dans l’univers des Elder Scrolls. Des prisonniers évadés découvrent qu’une faction reconstruit en secret une arme ancienne, et que le moyen de l’arrêter se trouve sur la lune.'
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
