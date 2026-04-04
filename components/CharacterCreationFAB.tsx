'use client'

import { useState } from 'react'
import { CharacterCreationWizard } from '@/components/CharacterCreationWizard'
import { cn } from '@/lib/cn'

export function CharacterCreationFAB() {
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* Bouton flottant en bas à droite (même design que le site) */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          'fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center',
          'border border-ui-gold/40 bg-ui-surface/80 backdrop-blur-sm text-ui-gold',
          'transition-all duration-300 hover:border-ui-gold hover:bg-ui-gold/10',
          'focus:outline-none focus:ring-2 focus:ring-ui-gold focus:ring-offset-2 focus:ring-offset-[rgb(var(--ui-bg))]',
          'shadow-md shadow-black/20'
        )}
        aria-label="Créer un personnage joueur"
        title="Créer ma fiche de personnage"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <line x1="19" y1="8" x2="19" y2="14" />
          <line x1="22" y1="11" x2="16" y2="11" />
        </svg>
      </button>

      {/* Modal plein écran / overlay */}
      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="character-creation-title"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative flex w-full max-w-2xl max-h-[90vh] flex-col border border-ui-gold/10 bg-ui-surface/20 backdrop-blur-sm shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Ornements de coins (même style que BookPage) */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-ui-gold/40 pointer-events-none" />
            <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-ui-gold/40 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-ui-gold/40 pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-ui-gold/40 pointer-events-none" />

            <div className="relative z-10 flex items-center justify-between shrink-0 border-b border-ui-gold/10 px-6 py-4">
              <h2
                id="character-creation-title"
                className="book-section-title mb-0 text-lg sm:text-xl"
              >
                Création de personnage
              </h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded p-2 text-ui-muted hover:bg-ui-gold/10 hover:text-ui-gold focus:outline-none focus:ring-2 focus:ring-ui-gold"
                aria-label="Fermer"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="relative z-10 flex-1 min-h-0 overflow-hidden p-6 sm:p-8 flex flex-col">
              <CharacterCreationWizard onClose={() => setOpen(false)} />
            </div>
          </div>
        </div>
      )}
    </>
  )
}
