'use client'

import { usePathname } from 'next/navigation'

const LANGUES = [
  { id: 'fr', nom: 'Français' },
  { id: 'en', nom: 'English' }
]

/** Passe à la même page dans une autre langue. Chaque langue est un site complet, d'où les vrais liens. */
export function ChoixLangue({ className = '' }: { className?: string }) {
  const chemin = usePathname() ?? '/'
  const ici = process.env.NEXT_PUBLIC_LANGUE || 'fr'
  const racine = process.env.NEXT_PUBLIC_RACINE ?? process.env.NEXT_PUBLIC_BASE_PATH ?? ''
  const page = chemin.endsWith('/') ? chemin : `${chemin}/`
  return (
    <nav className={`flex gap-3 text-sm ${className}`} aria-label="Langue / Language">
      {LANGUES.map((l) =>
        l.id === ici ? (
          <span key={l.id} lang={l.id} aria-current="true" className="py-2 text-ui-text">
            {l.nom}
          </span>
        ) : (
          <a key={l.id} lang={l.id} hrefLang={l.id} href={`${racine}${l.id === 'fr' ? '' : `/${l.id}`}${page}`} className="py-2 text-ui-gold underline underline-offset-4">
            {l.nom}
          </a>
        )
      )}
    </nav>
  )
}
