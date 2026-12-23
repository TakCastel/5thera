import type { Metadata } from 'next'
import './globals.css'
import { ConditionalLayout } from '@/components/ConditionalLayout'

export const metadata: Metadata = {
  title: { default: 'Au-delà de Nirn, campagne Elder Scrolls', template: '%s, Au-delà de Nirn' },
  description: 'Une campagne de jeu de rôle dans le monde de Skyrim. Vos personnages s’évadent d’une prison de montagne, et leur fuite les mènera jusqu’à la grande lune rouge.'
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
