'use client'

import { forwardRef } from 'react'
import type { PlayerCharacter, InventoryItem, EquipmentSlotId } from '@/lib/character-creation'
import { EQUIPMENT_SLOTS } from '@/lib/character-creation'

interface CharacterSheetPage2Props {
  character: PlayerCharacter
  className?: string
}

const sectionTitleClass =
  'text-sm font-semibold text-[rgb(var(--ui-gold))] border-b border-[rgba(var(--ui-gold),0.2)] pb-2 mb-3 flex items-center gap-3'
const sectionTitleSpanClass = 'h-px flex-1 bg-gradient-to-r from-[rgba(var(--ui-gold),0.3)] to-transparent'

export const CharacterSheetPage2 = forwardRef<HTMLDivElement, CharacterSheetPage2Props>(
  function CharacterSheetPage2({ character, className }, ref) {
    const inventory = character.inventory ?? []
    const spells = character.spells ?? []
    const equipment = character.equipment ?? {}
    const gold = character.gold ?? 0
    const notes = character.notes ?? ''

    return (
      <div
        ref={ref}
        className={
          'character-sheet character-sheet-page-2 flex flex-col bg-[rgb(var(--ui-surface))] border border-[rgba(var(--ui-gold),0.25)] rounded-[var(--ui-radius-lg)] p-6 sm:p-8 w-full max-w-2xl mx-auto print:max-w-none print:w-full print:min-h-[267mm] leading-relaxed ' +
          (className ?? '')
        }
      >
        {/* En-tête page 2 */}
        <header className="text-center border-b border-[rgba(var(--ui-gold),0.2)] pb-5 mb-6">
          <p className="text-xs text-[rgba(var(--ui-gold),0.85)] mb-2 uppercase tracking-wider" style={{ fontFamily: 'Cinzel, serif' }}>
            Beyond Nirn · Fiche de personnage (suite)
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[rgb(var(--ui-gold-bright))] tracking-wide" style={{ fontFamily: 'Cinzel, serif' }}>
            {character.name || 'Sans nom'}
          </h1>
        </header>

        {/* Grille 2×2 : chaque quadrant = 1/4 de page (style Oblivion) */}
        <div className="grid grid-cols-2 gap-4 mt-4 flex-1">
          {/* Équipement : 1/4 page (top-left) */}
          <section className="min-h-[74mm]">
            <h2 className={sectionTitleClass} style={{ fontFamily: 'Cinzel, serif' }}>
              <span>Équipement</span>
              <span className={sectionTitleSpanClass} />
            </h2>
            <div className="space-y-1.5">
              {EQUIPMENT_SLOTS.map((slot) => (
                <div key={slot.id} className="flex gap-2 items-baseline">
                  <span className="text-xs text-[rgb(var(--ui-muted))] w-16 shrink-0" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {slot.name}
                  </span>
                  <span className="text-sm text-[rgb(var(--ui-text))] flex-1 border-b border-[rgba(var(--ui-gold),0.15)] min-h-[1.25rem]" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {equipment[slot.id as EquipmentSlotId] ?? ''}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Or / Pièces : 1/4 page (top-right) */}
          <section className="min-h-[74mm]">
            <h2 className={sectionTitleClass} style={{ fontFamily: 'Cinzel, serif' }}>
              <span>Or / Pièces</span>
              <span className={sectionTitleSpanClass} />
            </h2>
            <div className="min-h-[1.25rem] border-b border-[rgba(var(--ui-gold),0.15)]" style={{ fontFamily: 'Inter, sans-serif' }}>
              {(gold ?? 0) !== 0 ? gold : ''}
            </div>
          </section>

          {/* Inventaire : 1/4 page (bottom-left) */}
          <section className="flex flex-col min-h-[74mm]">
            <h2 className={sectionTitleClass} style={{ fontFamily: 'Cinzel, serif' }}>
              <span>Inventaire</span>
              <span className={sectionTitleSpanClass} />
            </h2>
            <div className="flex-1 border border-[rgba(var(--ui-gold),0.2)] rounded-sm overflow-hidden min-h-0">
              <table className="w-full text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
                <thead>
                  <tr className="bg-[rgba(var(--ui-gold),0.08)]">
                    <th className="text-left py-2 px-3 text-[rgb(var(--ui-gold))] font-medium">Objet</th>
                    <th className="text-right py-2 px-3 w-16 text-[rgb(var(--ui-gold))] font-medium">Qté</th>
                  </tr>
                </thead>
                <tbody>
                  {inventory.length === 0
                    ? Array.from({ length: 6 }).map((_, i) => (
                        <tr key={i} className="border-t border-[rgba(var(--ui-gold),0.1)]">
                          <td className="py-2 px-3 text-[rgb(var(--ui-text))] min-h-[1.5rem]">&nbsp;</td>
                          <td className="py-2 px-3 text-right text-[rgb(var(--ui-muted))]">&nbsp;</td>
                        </tr>
                      ))
                    : inventory.map((item, i) => (
                        <tr key={i} className="border-t border-[rgba(var(--ui-gold),0.1)]">
                          <td className="py-2 px-3 text-[rgb(var(--ui-text))]">{item.name}</td>
                          <td className="py-2 px-3 text-right text-[rgb(var(--ui-muted))]">
                            {item.quantity ?? 1}
                          </td>
                        </tr>
                      ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="flex flex-col min-h-[74mm]">
            <h2 className={sectionTitleClass} style={{ fontFamily: 'Cinzel, serif' }}>
              <span>Sorts connus</span>
              <span className={sectionTitleSpanClass} />
            </h2>
            <div className="flex-1 border border-[rgba(var(--ui-gold),0.2)] rounded-sm p-3 min-h-0 overflow-auto">
              {spells.length > 0 ? (
                <ul className="space-y-1 text-sm text-[rgb(var(--ui-text))]" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {spells.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          </section>
        </div>

        {/* Notes */}
        {notes && (
          <section className="mt-6">
            <h2 className={sectionTitleClass} style={{ fontFamily: 'Cinzel, serif' }}>
              <span>Notes</span>
              <span className={sectionTitleSpanClass} />
            </h2>
            <p className="text-sm text-[rgb(var(--ui-text))] leading-relaxed whitespace-pre-wrap" style={{ fontFamily: 'Inter, sans-serif' }}>
              {notes}
            </p>
          </section>
        )}
      </div>
    )
  }
)
