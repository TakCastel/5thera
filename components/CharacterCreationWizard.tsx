'use client'

import { useRef, useState, useEffect } from 'react'
import { ChoiceButton, ChoiceLabel } from '@/components/ui/ChoiceButton'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import {
  RACE_CATEGORIES,
  SKILLS,
  deduceClass,
  getRaceById,
  getRacesByCategory,
  getSubRacesForRace,
  getSubRaceById,
  getDisplayRaceName,
  generateStorySuggestion,
  generateNarrativeBackground,
  type PlayerCharacter,
  type RaceId,
  type SkillId,
  type InventoryItem,
  type EquipmentSlotId,
} from '@/lib/character-creation'
import { CharacterSheet } from '@/components/CharacterSheet'
import { CharacterSheetPage2 } from '@/components/CharacterSheetPage2'
import { cn } from '@/lib/cn'

const STEPS = [
  { id: 'name', title: 'Identité', short: 'Nom', hint: 'Donnez un nom à votre personnage.' },
  { id: 'race', title: 'Origine', short: 'Race', hint: 'Choisissez une race et une sous-race.' },
  { id: 'primary', title: 'Affinités', short: '3 majeures', hint: 'Choisissez 3 affinités majeures, +4 au dé.' },
  { id: 'secondary', title: 'Talents', short: '3 mineures', hint: 'Choisissez 3 talents mineurs, +2 au dé.' },
  { id: 'background', title: 'Histoire', short: 'Prison', hint: 'Racontez pourquoi vous êtes en prison.' },
  { id: 'sheet', title: 'Fiche', short: 'Récap', hint: '' },
] as const

type StepId = (typeof STEPS)[number]['id']

type WizardPC = {
  name: string
  raceId: RaceId
  subRaceId?: string
  primarySkills: SkillId[]
  secondarySkills: SkillId[]
  background?: string
  customClassName?: string
  inventory?: InventoryItem[]
  spells?: string[]
  equipment?: Partial<Record<EquipmentSlotId, string>>
  gold?: number
  notes?: string
}

const INITIAL_PC: WizardPC = {
  name: '',
  raceId: 'imperial',
  subRaceId: 'colovian',
  primarySkills: [],
  secondarySkills: [],
  background: '',
  inventory: [],
  spells: [],
  equipment: {},
  gold: 0,
}

const STORAGE_KEY = 'creation-kit-wizard'

function loadSavedProgress(): { pc: WizardPC; stepIndex: number } | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const data = JSON.parse(raw) as { pc: Partial<WizardPC>; stepIndex?: number }
    if (!data.pc) return null
    let stepIndex = typeof data.stepIndex === 'number' ? data.stepIndex : 0
    if (stepIndex >= 4) stepIndex = stepIndex >= 5 ? 5 : 4
    return { pc: { ...INITIAL_PC, ...data.pc }, stepIndex }
  } catch {
    return null
  }
}

function saveProgress(pc: WizardPC, stepIndex: number) {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ pc, stepIndex }))
  } catch {
    // ignore
  }
}

function clearSavedProgress() {
  if (typeof window === 'undefined') return
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // ignore
  }
}

export function CharacterCreationWizard({
  onClose,
  standalone = false,
}: {
  onClose?: () => void
  standalone?: boolean
}) {
  const [stepIndex, setStepIndex] = useState(0)
  const [highestStepReached, setHighestStepReached] = useState(0)
  const [pc, setPc] = useState<WizardPC>(INITIAL_PC)
  const [hasRestored, setHasRestored] = useState(false)
  const sheetContainerRef = useRef<HTMLDivElement>(null)
  const [exporting, setExporting] = useState(false)

  // Restaurer la progression au montage (client uniquement)
  useEffect(() => {
    const saved = loadSavedProgress()
    if (saved) {
      setPc(saved.pc)
      setStepIndex(saved.stepIndex)
      setHighestStepReached(saved.stepIndex)
    }
    setHasRestored(true)
  }, [])

  // Débloquer les étapes dès qu'on a cliqué Suivant et atteint une nouvelle étape
  useEffect(() => {
    setHighestStepReached((prev) => Math.max(prev, stepIndex))
  }, [stepIndex])

  // Persister la progression à chaque changement (après restauration)
  useEffect(() => {
    if (!hasRestored) return
    saveProgress(pc, stepIndex)
  }, [pc, stepIndex, hasRestored])

  const step = STEPS[stepIndex]
  const stepId = step.id
  const isFirst = stepIndex === 0
  const isSheetStep = stepId === 'sheet'

  const subRaces = getSubRacesForRace(pc.raceId)
  const needsSubRace = subRaces.length > 0

  const canNext =
    stepId === 'name'
      ? pc.name.trim().length > 0
      : stepId === 'race'
        ? needsSubRace ? !!pc.subRaceId : true
        : stepId === 'primary'
        ? pc.primarySkills.length === 3 && new Set(pc.primarySkills).size === 3
        : stepId === 'secondary'
          ? pc.secondarySkills.length === 3 &&
            pc.secondarySkills.every((s) => !pc.primarySkills.includes(s))
          : stepId === 'background'
            ? (pc.background ?? '').trim().length > 0
            : true

  const stepHint = step.hint

  function handleNext() {
    if (isSheetStep) return
    setStepIndex((i) => Math.min(i + 1, STEPS.length - 1))
  }

  function handlePrev() {
    setStepIndex((i) => Math.max(i - 1, 0))
  }

  const fullPc: PlayerCharacter = {
    ...pc,
    subRaceId: pc.subRaceId,
    primarySkills: pc.primarySkills as [SkillId, SkillId, SkillId],
    secondarySkills: pc.secondarySkills as [SkillId, SkillId, SkillId],
    customClassName: pc.customClassName,
    createdAt: new Date().toISOString(),
  }

  async function handleSheetDownload() {
    if (!sheetContainerRef.current) return
    setExporting(true)
    try {
      const { default: html2canvas } = await import('html2canvas')
      const canvas = await html2canvas(sheetContainerRef.current, { backgroundColor: 'rgb(18, 18, 22)', scale: 2, useCORS: true, logging: false })
      const link = document.createElement('a')
      link.download = `fiche-${fullPc.name.replace(/\s+/g, '-') || 'personnage'}.png`
      link.href = canvas.toDataURL('image/png')
      link.click()
    } finally {
      setExporting(false)
    }
  }

  function handleSheetPrint() {
    const prevTitle = document.title
    document.title = ''
    window.print()
    window.onafterprint = () => {
      document.title = prevTitle
      window.onafterprint = null
    }
  }

  // Une étape est débloquée dès qu'on l'a atteinte via Suivant (ou en cliquant dessus)
  const canGoToStep = (index: number) => index <= highestStepReached

  // Layout type checkout : sidebar + contenu
  if (standalone) {
    return (
      <div className="h-full flex flex-col min-h-0 overflow-hidden">
        {/* En-tête */}
        <header className="shrink-0 py-4 border-b border-ui-gold/20">
          <h1 className="text-xl font-semibold text-ui-gold" style={{ fontFamily: 'Cinzel, serif' }}>
            Création de personnage
          </h1>
        </header>

        <div className="flex-1 min-h-0 flex overflow-hidden">
          {/* Sidebar étapes, toujours visible pour naviguer vers les étapes débloquées */}
          <aside className="shrink-0 w-52 border-r border-ui-gold/20 py-6 pr-4">
            <nav className="space-y-1" aria-label="Étapes">
              {STEPS.map((s, i) => {
                  const allowed = canGoToStep(i)
                  const isCurrent = stepIndex === i
                  const isPast = i < stepIndex
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => allowed && setStepIndex(i)}
                      disabled={!allowed}
                      className={cn(
                        'w-full text-left px-3 py-2 rounded-sm text-sm transition-colors',
                        'border-l-2 -ml-px pl-3',
                        isCurrent && 'border-ui-gold bg-ui-gold/10 text-ui-gold font-medium',
                        isPast && allowed && 'border-ui-gold/40 text-ui-gold hover:bg-ui-gold/5',
                        !allowed && 'border-transparent text-ui-muted/60 cursor-not-allowed'
                      )}
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      <span className="text-ui-gold/70 font-mono text-xs mr-2">{i + 1}</span>
                      {s.title}
                    </button>
                  )
                })}
              </nav>
            </aside>

          {/* Zone contenu */}
          <main className="flex-1 min-h-0 flex flex-col overflow-hidden">
            <div className={cn(
              "flex-1 p-6",
              ['race', 'primary', 'secondary'].includes(stepId) ? "overflow-hidden flex flex-col min-h-0" : "overflow-y-auto"
            )}>
              <div className={cn(
                "w-full",
                (stepId === 'name' || stepId === 'sheet') && "min-h-full flex flex-col justify-center items-center",
                ['race', 'primary', 'secondary'].includes(stepId) && "flex-1 min-h-0 overflow-hidden flex flex-col"
              )}>
                {stepId === 'name' && (
                  <StepName pc={pc} setPc={setPc} />
                )}
                {stepId === 'race' && (
                  <StepRace pc={pc} setPc={setPc} />
                )}
                {stepId === 'primary' && (
                  <StepPrimary pc={pc} setPc={setPc} />
                )}
                {stepId === 'secondary' && (
                  <StepSecondary pc={pc} setPc={setPc} />
                )}
                {stepId === 'background' && (
                  <StepBackground pc={pc} setPc={setPc} />
                )}
                {stepId === 'sheet' && (
                  <CharacterSheetExport
                    character={fullPc}
                    standalone
                    onClose={onClose}
                    containerRef={sheetContainerRef}
                    hideButtons
                  />
                )}
              </div>
            </div>

            {/* Pied : navigation */}
            <footer className="shrink-0 flex items-center justify-between gap-4 py-4 px-6 border-t border-ui-gold/20 bg-[rgb(var(--ui-surface))]/50">
              {!isSheetStep ? (
                <>
                  {stepHint && (
                    <span className="text-sm text-ui-muted" style={{ fontFamily: 'Inter, sans-serif' }}>
                      {stepHint}
                    </span>
                  )}
                  <div className="ml-auto flex gap-3">
                    {!isFirst && (
                      <ChoiceButton size="md" selected={false} onClick={handlePrev}>
                        Précédent
                      </ChoiceButton>
                    )}
                    <ChoiceButton
                      size="md"
                      selected
                      disabled={!canNext}
                      onClick={handleNext}
                    >
                      {stepIndex === STEPS.length - 2 ? 'Voir la fiche' : 'Suivant'}
                    </ChoiceButton>
                  </div>
                </>
              ) : (
                <div className="ml-auto flex flex-wrap gap-3">
                  <Button type="button" onClick={handleSheetPrint}>
                    Imprimer (A4)
                  </Button>
                  <Button type="button" variant="secondary" onClick={handleSheetDownload} disabled={exporting}>
                    {exporting ? 'Génération…' : 'Télécharger l\'image'}
                  </Button>
                </div>
              )}
            </footer>
          </main>
        </div>
      </div>
    )
  }

  // Mode modal (FAB)
  return (
    <div className="flex flex-col min-h-0">
      <div className="shrink-0 mb-4 pb-3 border-b border-ui-gold/10">
        <div className="flex flex-wrap gap-2">
          {STEPS.map((s, i) => {
              const allowed = canGoToStep(i)
              const isCurrent = stepIndex === i
              return (
                <ChoiceButton
                  key={s.id}
                  size="sm"
                  selected={isCurrent}
                  disabled={!allowed}
                  onClick={() => allowed && setStepIndex(i)}
                  className={cn(i < stepIndex && 'text-ui-gold')}
                >
                  {i + 1}. {s.short}
                </ChoiceButton>
              )
            })}
          </div>
        </div>
      <div className={cn(
        "flex-1 min-h-0 overflow-y-auto",
        (stepId === 'name' || stepId === 'sheet') && "flex flex-col items-center justify-center"
      )}>
        {stepId === 'name' && <StepName pc={pc} setPc={setPc} />}
        {stepId === 'race' && <StepRace pc={pc} setPc={setPc} />}
        {stepId === 'primary' && <StepPrimary pc={pc} setPc={setPc} />}
        {stepId === 'secondary' && <StepSecondary pc={pc} setPc={setPc} />}
        {stepId === 'background' && <StepBackground pc={pc} setPc={setPc} />}
        {stepId === 'sheet' && (
          <CharacterSheetExport
            character={fullPc}
            standalone={false}
            onClose={onClose}
            containerRef={sheetContainerRef}
            hideButtons
          />
        )}
      </div>
      <div className="shrink-0 flex justify-between gap-4 mt-4 pt-3 border-t border-ui-gold/10 items-center">
        {!isSheetStep ? (
          <>
            {!isFirst && <ChoiceButton size="md" selected={false} onClick={handlePrev}>Précédent</ChoiceButton>}
            {stepHint ? (
              <span className="text-sm text-ui-muted flex-1 text-center" style={{ fontFamily: 'Inter, sans-serif' }}>
                {stepHint}
              </span>
            ) : (
              <div className="flex-1" />
            )}
            <ChoiceButton size="md" selected disabled={!canNext} onClick={handleNext}>
              {stepIndex === STEPS.length - 2 ? 'Voir la fiche' : 'Suivant'}
            </ChoiceButton>
          </>
        ) : (
          <div className="ml-auto flex flex-wrap gap-3">
            <Button type="button" onClick={handleSheetPrint}>
              Imprimer (A4)
            </Button>
            <Button type="button" variant="secondary" onClick={handleSheetDownload} disabled={exporting}>
              {exporting ? 'Génération…' : 'Télécharger l\'image'}
            </Button>
            {onClose && (
              <Button type="button" variant="secondary" onClick={onClose}>Fermer</Button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

function StepName({ pc, setPc }: { pc: WizardPC; setPc: React.Dispatch<React.SetStateAction<WizardPC>> }) {
  return (
    <div className="max-w-md w-full text-center space-y-6">
      <p className="text-sm text-ui-text/80 leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
        Vous vous réveillez. La pierre. Les chaînes. Une cellule quelque part sur Tamriel. Quel nom portez-vous ?
      </p>
      <div className="space-y-2">
        <h2 className="text-lg font-semibold text-ui-gold" style={{ fontFamily: 'Cinzel, serif' }}>
          Identité
        </h2>
        <Input
          value={pc.name}
          onChange={(e) => setPc((p) => ({ ...p, name: e.target.value }))}
          placeholder="Nom du personnage"
          className="text-center w-full"
        />
      </div>
    </div>
  )
}

function StepRace({ pc, setPc }: { pc: WizardPC; setPc: React.Dispatch<React.SetStateAction<WizardPC>> }) {
  return (
    <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
      <div className="shrink-0 space-y-1 mb-4">
        <h2 className="text-lg font-semibold text-ui-gold" style={{ fontFamily: 'Cinzel, serif' }}>
          Origine
        </h2>
        <p className="text-sm text-ui-text/90 leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
          La race définit l'origine et les traits de votre personnage. Choisissez une race, puis une sous-race si proposée.
        </p>
      </div>
      <div className="flex-1 min-h-0 grid md:grid-cols-[280px_1fr] gap-6 overflow-hidden">
        <div className="space-y-3 overflow-y-auto min-h-0 pr-2 scrollbar-ui">
          {RACE_CATEGORIES.map((cat) => {
            const races = getRacesByCategory(cat.id)
            if (races.length === 0) return null
            return (
              <div key={cat.id}>
                <p className="text-xs font-medium text-ui-gold/70 mb-2 uppercase tracking-wider" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {cat.name}
                </p>
                <div className="space-y-1">
                  {races.map((r) => {
                    const selected = pc.raceId === r.id
                    return (
                      <ChoiceButton
                        key={r.id}
                        size="lg"
                        selected={selected}
                        onClick={() =>
                          setPc((p) => {
                            const newSubRaces = getSubRacesForRace(r.id as RaceId)
                            return {
                              ...p,
                              raceId: r.id as RaceId,
                              subRaceId: newSubRaces.length > 0 ? newSubRaces[0].id : undefined,
                            }
                          })
                        }
                        className="w-full justify-start"
                      >
                        {r.name}
                      </ChoiceButton>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
        <div className="border border-ui-gold/20 rounded-sm p-4 bg-ui-gold/5 min-h-[200px] overflow-y-auto overflow-x-hidden flex flex-col scrollbar-ui">
          <p className="text-xs font-medium text-ui-gold/70 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
            {getDisplayRaceName(pc.raceId, pc.subRaceId)}
          </p>
          {(() => {
            const race = getRaceById(pc.raceId)
            const subRace = pc.subRaceId ? getSubRaceById(pc.raceId, pc.subRaceId) : undefined
            if (!race) return null
            const subRaces = getSubRacesForRace(pc.raceId)
            return (
              <>
                {race.lore && <p className="text-sm text-ui-text/90 leading-relaxed mb-2 whitespace-pre-line" style={{ fontFamily: 'Inter, sans-serif' }}>{race.lore}</p>}
                {race.traits && <p className="text-sm text-ui-muted italic mb-2" style={{ fontFamily: 'Inter, sans-serif' }}><strong>Traits :</strong> {race.traits}</p>}
                {subRace?.lore && (
                  <div className="mt-3 pt-3 border-t border-ui-gold/20">
                    <p className="text-xs font-medium text-ui-gold/70 mb-1.5" style={{ fontFamily: 'Inter, sans-serif' }}>Sous-race : {subRace.name}</p>
                    <p className="text-sm text-ui-text/80 leading-relaxed whitespace-pre-line pl-3 border-l-2 border-ui-gold/30" style={{ fontFamily: 'Inter, sans-serif' }}>{subRace.lore}</p>
                  </div>
                )}
                {subRaces.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-ui-gold/20">
                    <p className="text-xs font-medium text-ui-gold/70 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>Sous-race</p>
                    <div className="flex flex-wrap gap-2">
                      {subRaces.map((sr) => {
                        const subSelected = pc.subRaceId === sr.id
                        return (
                          <ChoiceButton
                            key={sr.id}
                            size="md"
                            selected={subSelected}
                            onClick={() => setPc((p) => ({ ...p, subRaceId: sr.id }))}
                            title={sr.description}
                          >
                            {sr.name}
                          </ChoiceButton>
                        )
                      })}
                    </div>
                  </div>
                )}
              </>
            )
          })()}
        </div>
      </div>
    </div>
  )
}

const SKILL_SECTIONS = [
  { id: 'Martial', name: 'Guerrier' },
  { id: 'Furtivité', name: 'Voleur' },
  { id: 'Magie', name: 'Magie' },
] as const

function StepPrimary({ pc, setPc }: { pc: WizardPC; setPc: React.Dispatch<React.SetStateAction<WizardPC>> }) {
  return (
    <div className="flex flex-col min-h-0 flex-1">
      <div className="shrink-0 space-y-1 mb-3">
        <h2 className="text-lg font-semibold text-ui-gold" style={{ fontFamily: 'Cinzel, serif' }}>
          Affinités
        </h2>
        <p className="text-sm text-ui-text/90 leading-snug" style={{ fontFamily: 'Inter, sans-serif' }}>
          Choisissez <strong>3 affinités majeures</strong>, +4 au dé. <span className="text-ui-gold font-medium">{pc.primarySkills.length} / 3 choisies</span>
        </p>
      </div>
      <div className="flex-1 min-h-0 min-w-0">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {SKILL_SECTIONS.map((section) => {
          const sectionSkills = SKILLS.filter((s) => s.category === section.id)
          if (sectionSkills.length === 0) return null
          return (
            <div key={section.id} className="space-y-2">
              <p className="text-xs font-medium text-ui-gold/70 uppercase tracking-wider" style={{ fontFamily: 'Inter, sans-serif' }}>
                {section.name}
              </p>
              <div className="space-y-1.5">
                {sectionSkills.map((s) => {
                  const selected = pc.primarySkills.includes(s.id)
                  const disabled = pc.secondarySkills.includes(s.id)
                  return (
                    <ChoiceLabel key={s.id} selected={selected} disabled={disabled} className="p-2">
                      <input
                        type="checkbox"
                        checked={selected}
                        disabled={disabled}
                        onChange={() => {
                          if (disabled) return
                          setPc((p) => {
                            const next = selected ? p.primarySkills.filter((id) => id !== s.id) : p.primarySkills.length < 3 ? [...p.primarySkills, s.id] : p.primarySkills
                            return { ...p, primarySkills: next }
                          })
                        }}
                        className="sr-only"
                      />
                      <span className={cn('font-medium block', selected ? 'text-ui-gold' : 'text-ui-text')}>{s.name}</span>
                      <p className="text-xs mt-0.5 text-ui-muted leading-snug line-clamp-1">{s.description}</p>
                    </ChoiceLabel>
                  )
                })}
              </div>
            </div>
          )
        })}
        </div>
      </div>
    </div>
  )
}

function StepSecondary({ pc, setPc }: { pc: WizardPC; setPc: React.Dispatch<React.SetStateAction<WizardPC>> }) {
  const tesClass = pc.primarySkills.length === 3 && pc.secondarySkills.length === 3 ? deduceClass(pc.primarySkills, pc.secondarySkills) : null
  return (
    <div className="flex flex-col min-h-0 flex-1">
      <div className="shrink-0 space-y-1 mb-3">
        <h2 className="text-lg font-semibold text-ui-gold" style={{ fontFamily: 'Cinzel, serif' }}>
          Talents
        </h2>
        <p className="text-sm text-ui-text/90 leading-snug" style={{ fontFamily: 'Inter, sans-serif' }}>
          Choisissez <strong>3 talents mineurs</strong>, +2 au dé, différents des affinités. <span className="text-ui-gold font-medium">{pc.secondarySkills.length} / 3 choisis</span>
        </p>
      </div>
      <div className="flex-1 min-h-0 min-w-0">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {SKILL_SECTIONS.map((section) => {
          const sectionSkills = SKILLS.filter((s) => s.category === section.id)
          if (sectionSkills.length === 0) return null
          return (
            <div key={section.id} className="space-y-2">
              <p className="text-xs font-medium text-ui-gold/70 uppercase tracking-wider" style={{ fontFamily: 'Inter, sans-serif' }}>
                {section.name}
              </p>
              <div className="space-y-1.5">
                {sectionSkills.map((s) => {
                  const isPrimary = pc.primarySkills.includes(s.id)
                  const selected = pc.secondarySkills.includes(s.id)
                  if (isPrimary) {
                    return (
                      <div
                        key={s.id}
                        className="p-2 rounded-sm border border-ui-gold/5 bg-ui-surface/40 text-ui-muted/40 cursor-default"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      >
                        <span className="font-medium block text-ui-muted/50">{s.name} <span className="text-ui-gold/40 text-xs font-normal">· validé</span></span>
                        <p className="text-xs mt-0.5 leading-snug line-clamp-1 opacity-60">{s.description}</p>
                      </div>
                    )
                  }
                  return (
                    <ChoiceLabel key={s.id} selected={selected} className="p-2">
                      <input
                        type="checkbox"
                        checked={selected}
                        onChange={() => {
                          setPc((p) => {
                            const next = selected ? p.secondarySkills.filter((id) => id !== s.id) : p.secondarySkills.length < 3 ? [...p.secondarySkills, s.id] : p.secondarySkills
                            return { ...p, secondarySkills: next }
                          })
                        }}
                        className="sr-only"
                      />
                      <span className={cn('font-medium block', selected ? 'text-ui-gold' : 'text-ui-text')}>{s.name}</span>
                      <p className="text-xs mt-0.5 text-ui-muted leading-snug line-clamp-1">{s.description}</p>
                    </ChoiceLabel>
                  )
                })}
              </div>
            </div>
          )
        })}
        </div>
      </div>
      {tesClass && (
        <div className="p-4 border border-ui-gold/20 rounded-sm bg-ui-gold/5 mt-4 space-y-3">
          <div>
            <p className="text-sm font-medium text-ui-gold mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>Profil suggéré : {tesClass.name}</p>
            <p className="text-sm text-ui-text/90 leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>{tesClass.description}</p>
          </div>
          <label className="block">
            <span className="block text-xs font-medium text-ui-gold/80 mb-1.5" style={{ fontFamily: 'Inter, sans-serif' }}>Nom de la classe pour la fiche</span>
            <Input
              value={pc.customClassName ?? tesClass.name}
              onChange={(e) => setPc((p) => ({ ...p, customClassName: e.target.value.trim() || undefined }))}
              placeholder={tesClass.name}
              className="text-sm"
            />
          </label>
        </div>
      )}
    </div>
  )
}

function StepBackground({ pc, setPc }: { pc: WizardPC; setPc: React.Dispatch<React.SetStateAction<WizardPC>> }) {
  const pcInput = {
    name: pc.name,
    raceId: pc.raceId,
    subRaceId: pc.subRaceId,
    primarySkills: pc.primarySkills,
    secondarySkills: pc.secondarySkills,
  }
  const suggestion = generateStorySuggestion(pcInput)

  function handleUseSuggestion() {
    const narrative = generateNarrativeBackground(pcInput)
    setPc((p) => ({ ...p, background: narrative }))
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-ui-gold" style={{ fontFamily: 'Cinzel, serif' }}>
        Histoire
      </h2>
      <p className="text-sm text-ui-text/90 leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
        Racontez <strong>pourquoi votre personnage se retrouve en prison</strong> dans cette forteresse à la frontière Cyrodiil–Hammerfell. Son passé, son métier, les circonstances de son arrestation.
      </p>

      <div className="p-4 border border-ui-gold/20 rounded-sm bg-ui-gold/5 space-y-3">
        <p className="text-xs font-medium text-ui-gold/80 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
          Suggestion selon votre personnage
        </p>
        <p className="text-sm text-ui-text/90 leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
          {suggestion}
        </p>
        <ChoiceButton size="md" selected onClick={handleUseSuggestion}>
          Utiliser cette suggestion
        </ChoiceButton>
      </div>

      <label className="block">
        <span className="block text-sm font-medium text-ui-gold/90 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
          Votre récit
        </span>
        <p className="text-xs text-ui-muted mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
          Modifiez librement ou écrivez votre propre histoire.
        </p>
        <textarea
          value={pc.background ?? ''}
          onChange={(e) => setPc((p) => ({ ...p, background: e.target.value }))}
          placeholder="Ancien soldat impérial, a quitté la légion après la Grande Guerre. Arrêté pour désertion à la frontière…"
          rows={4}
          className="ui-input min-h-[8rem] resize-y leading-relaxed w-full"
        />
      </label>
    </div>
  )
}

function CharacterSheetExport({
  character,
  standalone,
  onClose,
  containerRef,
  hideButtons,
}: {
  character: PlayerCharacter
  standalone: boolean
  onClose?: () => void
  containerRef?: React.RefObject<HTMLDivElement | null>
  hideButtons?: boolean
}) {
  const localRef = useRef<HTMLDivElement>(null)
  const sheetContainerRef = containerRef ?? localRef
  const [exporting, setExporting] = useState(false)

  async function handleDownload() {
    if (!sheetContainerRef.current) return
    setExporting(true)
    try {
      const { default: html2canvas } = await import('html2canvas')
      const canvas = await html2canvas(sheetContainerRef.current, { backgroundColor: 'rgb(18, 18, 22)', scale: 2, useCORS: true, logging: false })
      const link = document.createElement('a')
      link.download = `fiche-${character.name.replace(/\s+/g, '-') || 'personnage'}.png`
      link.href = canvas.toDataURL('image/png')
      link.click()
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold text-ui-gold" style={{ fontFamily: 'Cinzel, serif' }}>
        Fiche de personnage
      </h2>
      <p className="text-sm text-ui-text/90 leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
        Votre fiche est prête. Imprimez-la au format A4 ou téléchargez l'image pour l'envoyer au meneur de jeu.
      </p>
      <div id="character-sheet-print" ref={sheetContainerRef} className="character-sheet-print flex flex-col items-center gap-6 bg-ui-bg p-6 border border-ui-gold/10 rounded-sm">
        <CharacterSheet character={character} />
        <div className="hidden print:block w-full">
          <CharacterSheetPage2 character={character} />
        </div>
      </div>

      {!hideButtons && (
        <div className="flex flex-wrap gap-3">
          <Button
            type="button"
            onClick={() => {
              const prevTitle = document.title
              document.title = ''
              window.print()
              window.onafterprint = () => {
                document.title = prevTitle
                window.onafterprint = null
              }
            }}
          >
            Imprimer (A4)
          </Button>
          <Button type="button" variant="secondary" onClick={handleDownload} disabled={exporting}>
            {exporting ? 'Génération…' : 'Télécharger l\'image'}
          </Button>
          {!standalone && onClose && (
            <Button type="button" variant="secondary" onClick={onClose}>Fermer</Button>
          )}
        </div>
      )}
    </div>
  )
}
