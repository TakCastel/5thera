'use client'

import { forwardRef } from 'react'
import type { PlayerCharacter } from '@/lib/character-creation'
import {
  getRaceById,
  getSubRaceById,
  getDisplayRaceName,
  getSkillById,
  getSkillLevel,
  deduceClass,
  SKILLS,
} from '@/lib/character-creation'

const SKILL_SECTIONS = [
  { id: 'Martial', name: 'Guerrier' },
  { id: 'Furtivité', name: 'Voleur' },
  { id: 'Magie', name: 'Magie' },
] as const

interface CharacterSheetProps {
  character: PlayerCharacter
  className?: string
}

export const CharacterSheet = forwardRef<HTMLDivElement, CharacterSheetProps>(
  function CharacterSheet({ character, className }, ref) {
    const race = getRaceById(character.raceId)
    const subRace = character.subRaceId
      ? getSubRaceById(character.raceId, character.subRaceId)
      : undefined
    const displayRaceName = getDisplayRaceName(character.raceId, character.subRaceId)
    const tesClass =
      character.primarySkills.length === 3 && character.secondarySkills.length === 3
        ? deduceClass(character.primarySkills, character.secondarySkills)
        : null
    const displayClassName = character.customClassName?.trim() || tesClass?.name

    return (
      <div
        ref={ref}
        className={
          'character-sheet bg-[rgb(var(--ui-surface))] border border-[rgba(var(--ui-gold),0.25)] rounded-[var(--ui-radius-lg)] p-6 sm:p-8 max-w-2xl mx-auto leading-relaxed ' +
          (className ?? '')
        }
      >
        {/* En-tête */}
        <header className="text-center border-b border-[rgba(var(--ui-gold),0.2)] pb-5 mb-6">
          <p className="text-xs text-[rgba(var(--ui-gold),0.85)] mb-2 uppercase tracking-wider" style={{ fontFamily: 'Cinzel, serif' }}>
            Beyond Nirn · Fiche de personnage joueur
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[rgb(var(--ui-gold-bright))] tracking-wide" style={{ fontFamily: 'Cinzel, serif' }}>
            {character.name || 'Sans nom'}
          </h1>
        </header>

        {/* Identité (race + description) */}
        <section className="mb-6">
          <h2 className="text-sm font-semibold text-[rgb(var(--ui-gold))] border-b border-[rgba(var(--ui-gold),0.2)] pb-2 mb-3 flex items-center gap-3" style={{ fontFamily: 'Cinzel, serif' }}>
            <span>Identité</span>
            <span className="h-px flex-1 bg-gradient-to-r from-[rgba(var(--ui-gold),0.3)] to-transparent" />
          </h2>
          <div className="flex flex-wrap gap-x-6 gap-y-1">
            <p className="text-sm text-[rgb(var(--ui-text))]" style={{ fontFamily: 'Inter, sans-serif' }}>
              <strong>Race :</strong> {displayRaceName}
            </p>
            {displayClassName && (
              <p className="text-sm text-[rgb(var(--ui-text))]" style={{ fontFamily: 'Inter, sans-serif' }}>
                <strong>Classe :</strong> {displayClassName}
              </p>
            )}
          </div>
          {(subRace?.description ?? race?.description) && (
            <p className="text-xs text-[rgb(var(--ui-muted))] mt-2 italic leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
              {subRace?.description ?? race?.description}
            </p>
          )}
        </section>

        {/* Récit / Histoire */}
        {character.background && (
          <section className="mb-6">
            <h2 className="text-sm font-semibold text-[rgb(var(--ui-gold))] border-b border-[rgba(var(--ui-gold),0.2)] pb-2 mb-3 flex items-center gap-3" style={{ fontFamily: 'Cinzel, serif' }}>
              <span>Récit</span>
              <span className="h-px flex-1 bg-gradient-to-r from-[rgba(var(--ui-gold),0.3)] to-transparent" />
            </h2>
            <p className="text-sm text-[rgb(var(--ui-text))] leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
              {character.background}
            </p>
          </section>
        )}

        {/* Compétences par catégorie */}
        <section>
          <h2 className="text-sm font-semibold text-[rgb(var(--ui-gold))] border-b border-[rgba(var(--ui-gold),0.2)] pb-2 mb-3 flex items-center gap-3" style={{ fontFamily: 'Cinzel, serif' }}>
            <span>Compétences</span>
            <span className="h-px flex-1 bg-gradient-to-r from-[rgba(var(--ui-gold),0.3)] to-transparent" />
          </h2>
          <div className="flex flex-wrap gap-x-4 gap-y-1 mb-4 text-xs text-[rgb(var(--ui-muted))]" style={{ fontFamily: 'Inter, sans-serif' }}>
            <span><strong className="text-[rgb(var(--ui-gold-bright))]">★ Primaire</strong> +4 au d20</span>
            <span><strong className="text-[rgba(var(--ui-gold),0.9)]">◦ Secondaire</strong> +2</span>
            <span><strong className="text-[rgb(var(--ui-muted))]">·</strong> Autre 0</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {SKILL_SECTIONS.map((section) => {
              const sectionSkills = SKILLS.filter((s) => s.category === section.id)
              if (sectionSkills.length === 0) return null
              return (
                <div key={section.id} className="space-y-2">
                  <p className="text-xs font-medium text-[rgba(var(--ui-gold),0.8)] uppercase tracking-wider pb-1 border-b border-[rgba(var(--ui-gold),0.15)]" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {section.name}
                  </p>
                  <ul className="space-y-2">
                    {sectionSkills.map((s) => {
                      const skill = getSkillById(s.id)
                      const level = getSkillLevel(character, s.id)
                      const levelLabel =
                        level === 'primary' ? '★ +4' : level === 'secondary' ? '◦ +2' : '·'
                      const levelClass =
                        level === 'primary'
                          ? 'text-[rgb(var(--ui-gold-bright))] font-semibold'
                          : level === 'secondary'
                            ? 'text-[rgba(var(--ui-gold),0.95)]'
                            : 'text-[rgb(var(--ui-muted))]'
                      return (
                        <li
                          key={s.id}
                          className="flex flex-col gap-0.5"
                          style={{ fontFamily: 'Inter, sans-serif' }}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-medium text-[rgb(var(--ui-text))]">
                              {skill?.name ?? s.id}
                            </span>
                            <span className={`shrink-0 text-xs ${levelClass}`}>
                              {levelLabel}
                            </span>
                          </div>
                          {skill?.actions && (
                            <p className="text-xs text-[rgb(var(--ui-muted))] leading-snug pl-0">
                              {skill.actions}
                            </p>
                          )}
                        </li>
                      )
                    })}
                  </ul>
                </div>
              )
            })}
          </div>
        </section>
      </div>
    )
  }
)
