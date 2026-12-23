'use client'

import { useState } from 'react'

/** Copie un texte dans le presse-papiers. */
export function Copier({ texte, nom = 'Copier' }: { texte: string; nom?: string }) {
  const [etat, setEtat] = useState<'' | 'ok' | 'non'>('')
  return (
    <button
      type="button"
      className="min-h-11 text-sm text-ui-gold underline underline-offset-4"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(texte)
          setEtat('ok')
        } catch {
          setEtat('non')
        }
        setTimeout(() => setEtat(''), 1800)
      }}
    >
      {etat === 'ok' ? 'Copié' : etat === 'non' ? 'Copie impossible' : nom}
    </button>
  )
}
