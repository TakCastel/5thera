'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { CharacterSheet } from '@/components/CharacterSheet'
import { CharacterSheetPage2 } from '@/components/CharacterSheetPage2'
import { Button } from '@/components/ui/Button'
import { ChoiceButton, ChoiceCheckbox } from '@/components/ui/ChoiceButton'
import { Field, Input, Textarea } from '@/components/ui/Input'
import {
  CONFISCATED_BY_CLASS,
  EQUIPMENT_SLOTS,
  NEW_CHARACTER,
  PRONOUNS,
  RACE_CATEGORIES,
  SAVOIRS,
  SKILLS,
  SKILL_CAP,
  SKILL_CATEGORIES,
  WEAPON_TYPES,
  deduceClass,
  generateStory,
  getClassName,
  getDisplayRaceName,
  getMaxHealth,
  getMaxMagic,
  getRaceById,
  getRacesByCategory,
  getSkillValue,
  getStoryKey,
  getSubRacesForRace,
  isStoryStale,
  normalizeCharacter,
  type PlayerCharacter,
  type RaceId,
  type SkillId,
  type WeaponTypeId,
} from '@/lib/character-creation'
import { cn } from '@/lib/cn'

const STEPS = [
  { id: 'name', title: 'Identity' },
  { id: 'race', title: 'Origin' },
  { id: 'majors', title: 'Major' },
  { id: 'minors', title: 'Minor' },
  { id: 'story', title: 'Story' },
  { id: 'gear', title: 'Belongings' },
  { id: 'sheet', title: 'Sheet' },
] as const

type StepId = (typeof STEPS)[number]['id']

/** Ce qui empêche de quitter une étape, ou null si elle est complète. */
function getProblem(step: StepId, pc: PlayerCharacter): string | null {
  switch (step) {
    case 'name':
      return pc.name.trim() ? null : 'Enter a name for your character to continue.'
    case 'race':
      return getSubRacesForRace(pc.raceId).length > 0 && !pc.subRaceId ? 'Choose a lineage to continue.' : null
    case 'majors':
      return missing(3 - pc.primarySkills.length, 'major')
    case 'minors':
      return missing(3 - pc.secondarySkills.length, 'minor')
    case 'story':
      return pc.background.trim() ? null : 'Describe your character’s arrest or use the suggested story.'
    default:
      return null
  }
}

function missing(count: number, word: string): string | null {
  if (count <= 0) return null
  return `You still have ${count} ${word} skill${count > 1 ? 's' : ''} to choose.`
}

const canGoTo = (index: number, pc: PlayerCharacter) => STEPS.slice(0, index).every((s) => !getProblem(s.id, pc))

const STORAGE_KEY = 'creation-kit-wizard-en'
const STORAGE_VERSION = 2

function loadSave(): { pc: PlayerCharacter; stepIndex: number } | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const data: unknown = raw ? JSON.parse(raw) : null
    if (!data || typeof data !== 'object' || !('pc' in data)) return null
    const pc = normalizeCharacter(data.pc)
    let index = 'stepIndex' in data && typeof data.stepIndex === 'number' ? Math.trunc(data.stepIndex) : 0
    // La première version avait six étapes, la fiche en dernier.
    if (!('version' in data) && index >= 5) index = STEPS.length - 1
    index = Math.min(STEPS.length - 1, Math.max(0, index))
    while (index > 0 && !canGoTo(index, pc)) index--
    return { pc, stepIndex: index }
  } catch {
    return null
  }
}

function writeSave(pc: PlayerCharacter, stepIndex: number) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: STORAGE_VERSION, pc, stepIndex }))
  } catch {
    // Navigation privée ou stockage plein : le créateur marche quand même, sans mémoire.
  }
}

type StepProps = {
  pc: PlayerCharacter
  update: (patch: Partial<PlayerCharacter>) => void
}

export function CharacterCreationWizard() {
  const [stepIndex, setStepIndex] = useState(0)
  const [pc, setPc] = useState<PlayerCharacter>(NEW_CHARACTER)
  const [restored, setRestored] = useState(false)
  const confirmRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const save = loadSave()
    if (save) {
      setPc(save.pc)
      setStepIndex(save.stepIndex)
    }
    setRestored(true)
  }, [])

  useEffect(() => {
    if (restored) writeSave(pc, stepIndex)
  }, [pc, stepIndex, restored])

  const step = STEPS[stepIndex]
  const problem = getProblem(step.id, pc)
  const update = (patch: Partial<PlayerCharacter>) => setPc((p) => ({ ...p, ...patch }))

  function goTo(index: number) {
    if (index < 0 || index >= STEPS.length || !canGoTo(index, pc)) return
    setStepIndex(index)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  function startOver() {
    setPc(NEW_CHARACTER)
    setStepIndex(0)
    confirmRef.current?.close()
  }

  return (
    <div className="creation">
      <header className="creation-header">
        <Link href="/">Back to home</Link>
        <h1>Create a Character</h1>
        <button type="button" onClick={() => confirmRef.current?.showModal()}>
          New character
        </button>
      </header>

      <div className="creation-body">
        <nav className="creation-steps" aria-label="Steps">
          <ol>
            {STEPS.map((s, i) => (
              <li key={s.id}>
                <button
                  type="button"
                  disabled={!canGoTo(i, pc)}
                  aria-current={i === stepIndex ? 'step' : undefined}
                  aria-label={`${i + 1}. ${s.title}`}
                  onClick={() => goTo(i)}
                >
                  <b>{i + 1}</b>
                  <span>{s.title}</span>
                </button>
              </li>
            ))}
          </ol>
        </nav>

        <main className={cn('creation-main', step.id === 'sheet' && 'creation-main--wide')}>
          {step.id === 'name' && <StepName pc={pc} update={update} />}
          {step.id === 'race' && <StepRace pc={pc} update={update} />}
          {step.id === 'majors' && <StepSkills kind="majors" pc={pc} update={update} />}
          {step.id === 'minors' && <StepSkills kind="minors" pc={pc} update={update} />}
          {step.id === 'story' && <StepStory pc={pc} update={update} />}
          {step.id === 'gear' && <StepGear pc={pc} update={update} />}
          {step.id === 'sheet' && <StepSheet pc={pc} update={update} goToStory={() => goTo(4)} />}
        </main>
      </div>

      {step.id === 'sheet' ? null : (
        <footer className="creation-footer">
          <p role="status">{problem}</p>
          {stepIndex > 0 ? (
            <Button type="button" variant="secondary" onClick={() => goTo(stepIndex - 1)}>
              Back
            </Button>
          ) : null}
          <Button type="button" disabled={problem !== null} onClick={() => goTo(stepIndex + 1)}>
            {stepIndex === STEPS.length - 2 ? 'See the sheet' : 'Next'}
          </Button>
        </footer>
      )}

      <dialog ref={confirmRef} className="creation-dialog" aria-labelledby="creation-dialog-title">
        <h2 id="creation-dialog-title">Start over with a new character?</h2>
        <p>
          {pc.name.trim() ? `The sheet for ${pc.name.trim()}` : 'The current sheet'} will be permanently erased. To
          keep it, print it or download it first from the last step.
        </p>
        <div>
          <Button type="button" variant="secondary" onClick={() => confirmRef.current?.close()}>
            Keep this character
          </Button>
          <Button type="button" onClick={startOver}>
            Erase and start over
          </Button>
        </div>
      </dialog>
    </div>
  )
}

function StepIntro({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="creation-intro">
      <h2 className="creation-step-title">{title}</h2>
      <p>{children}</p>
    </div>
  )
}

function StepName({ pc, update }: StepProps) {
  return (
    <div className="creation-narrow">
      <StepIntro title="Your Character’s Name">
        At the start of the campaign, your character is being held at Fort Breakstone, an Imperial fortress isolated in
        the mountains. The following steps determine your character’s people, skills, story, and belongings. The process
        takes about fifteen minutes, and you can return to an earlier step at any time. Begin by choosing a name.
      </StepIntro>
      <Field label="Character name">
        <Input value={pc.name} maxLength={60} onChange={(e) => update({ name: e.target.value })} autoComplete="off" />
      </Field>
      <fieldset className="ui-field">
        <legend className="ui-field-label">Pronoun used for your character</legend>
        <div className="creation-choices">
          {PRONOUNS.map((p) => (
            <ChoiceButton key={p.id} selected={pc.pronoun === p.id} onClick={() => update({ pronoun: p.id })}>
              {p.name}
            </ChoiceButton>
          ))}
        </div>
      </fieldset>
    </div>
  )
}

function StepRace({ pc, update }: StepProps) {
  const race = getRaceById(pc.raceId)
  const subRaces = getSubRacesForRace(pc.raceId)
  const subRace = subRaces.find((s) => s.id === pc.subRaceId)
  const category = RACE_CATEGORIES.find((c) => c.id === race?.category)
  const choose = (raceId: RaceId) => {
    if (raceId !== pc.raceId) update({ raceId, subRaceId: undefined })
  }

  return (
    <>
      <StepIntro title="Your Character’s People">
        The campaign takes place in Tamriel, a continent shared by humans, elves, and peoples who resemble cats or
        lizards. Your character’s people determines their origin, their reputation among others, and their trait, an
        advantage that can be used during play. Some peoples are divided into lineages, from which you must choose. The
        peoples at the end of the list are very rare and require the approval of the GM, the game master.
      </StepIntro>
      <div className="creation-race">
        <div className="md:hidden">
          <Field label="People">
            <select className="ui-input" value={pc.raceId} onChange={(e) => choose(e.target.value as RaceId)}>
              {RACE_CATEGORIES.map((cat) => (
                <optgroup key={cat.id} label={cat.name}>
                  {getRacesByCategory(cat.id).map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </Field>
        </div>
        <div className="creation-race-list scrollbar-ui">
          {RACE_CATEGORIES.map((cat) => (
            <div key={cat.id}>
              <h3 className="creation-section-label">{cat.name}</h3>
              {getRacesByCategory(cat.id).map((r) => (
                <ChoiceButton key={r.id} selected={pc.raceId === r.id} onClick={() => choose(r.id)}>
                  {r.name}
                </ChoiceButton>
              ))}
            </div>
          ))}
        </div>

        {race ? (
          <section className="creation-race-detail" aria-live="polite">
            <h3 className="creation-race-name">{getDisplayRaceName(pc.raceId, undefined, pc.pronoun)}</h3>
            <p>{race.description}</p>
            {category && category.id !== 'tamriel' ? <p className="text-ui-gold">{category.description}</p> : null}

            {subRaces.length > 0 ? (
              <fieldset className="ui-field">
                <legend className="ui-field-label">Lineage</legend>
                <div className="creation-choices">
                  {subRaces.map((s) => (
                    <ChoiceButton key={s.id} selected={s.id === pc.subRaceId} onClick={() => update({ subRaceId: s.id })}>
                      {pc.pronoun === 'elle' ? (s.fem ?? s.name) : s.name}
                    </ChoiceButton>
                  ))}
                </div>
                {subRace ? <p className="mt-3">{subRace.description}</p> : null}
              </fieldset>
            ) : null}

            <div className="creation-panel">
              <h4 className="creation-section-label">Trait: {race.trait.name}</h4>
              <p>{race.trait.rule}</p>
              <p className="ui-field-help mt-3">
                A roll is made with a twenty-sided die when the outcome of an action is uncertain. You add your level in the
                skill being used, which is between 0 and 4 at the start of the campaign. Rerolling means rolling the die a
                second time. A session is one evening of play, and a scene is one moment in the story. Health represents
                your character’s hit points.
              </p>
            </div>
            <p>{race.lore}</p>
          </section>
        ) : null}
      </div>
    </>
  )
}

function StepSkills({ kind, pc, update }: StepProps & { kind: 'majors' | 'minors' }) {
  const isMajors = kind === 'majors'
  const chosen = isMajors ? pc.primarySkills : pc.secondarySkills
  const others = isMajors ? pc.secondarySkills : pc.primarySkills
  const full = chosen.length >= 3
  const cls = !isMajors && pc.primarySkills.length === 3 && full ? deduceClass(pc.primarySkills, chosen) : null

  function toggle(id: SkillId) {
    const next = chosen.includes(id) ? chosen.filter((s) => s !== id) : full ? chosen : [...chosen, id]
    update(isMajors ? { primarySkills: next } : { secondarySkills: next })
  }

  return (
    <>
      <StepIntro title={isMajors ? 'Your Three Major Skills' : 'Your Three Minor Skills'}>
        {isMajors
          ? 'For each difficult action, you roll a twenty-sided die, the d20, and add your level in the corresponding skill. The three major skills are your character’s specialties and give them +4 each. Choose at least one attack skill, such as Melee Combat, Archery, or Destruction.'
          : 'The three minor skills round out your character’s training and give them +2 each. If your character does not yet have Defense or Athletics, choose one of the two, because these skills are used to avoid blows. The nine remaining skills stay at 0. Your character can still use them, with the exception of the five schools of magic, whose spells are then unavailable.'}
      </StepIntro>
      <p className="creation-count" role="status">
        <b>{chosen.length} of 3</b>
        {full ? '. To change your selection, first uncheck a skill.' : null}
      </p>

      {cls ? (
        <div className="creation-panel mb-6">
          <h3 className="creation-section-label">Suggested class: {getClassName(cls, pc.pronoun)}</h3>
          <p className="mb-3">{cls.description}</p>
          <Field
            label="Change the class name"
            help="The class sums up your character’s profession, based on their six skills. You can replace this name with one of your own."
          >
            <Input
              value={pc.customClassName}
              maxLength={40}
              placeholder={getClassName(cls, pc.pronoun)}
              onChange={(e) => update({ customClassName: e.target.value })}
            />
          </Field>
        </div>
      ) : null}

      <div className="creation-skills">
        {SKILL_CATEGORIES.map((cat) => (
          <fieldset key={cat.id}>
            <legend className="creation-section-label">{cat.name}</legend>
            {SKILLS.filter((s) => s.category === cat.id).map((s) => {
              const checked = chosen.includes(s.id)
              const taken = others.includes(s.id)
              return (
                <ChoiceCheckbox
                  key={s.id}
                  checked={checked}
                  disabled={taken || (full && !checked)}
                  onChange={() => toggle(s.id)}
                >
                  <b>
                    {s.name}
                    {taken ? <small>already {isMajors ? 'minor' : 'major'}</small> : null}
                    {checked ? <small>{isMajors ? '+4' : '+2'}</small> : null}
                  </b>
                  <span>{s.description}</span>
                </ChoiceCheckbox>
              )
            })}
          </fieldset>
        ))}
      </div>
    </>
  )
}

/** Prévient que le récit décrit d'anciens choix, sans rien écraser de lui-même. */
function StaleStory({ pc, onReplace }: { pc: PlayerCharacter; onReplace: () => void }) {
  if (!isStoryStale(pc)) return null
  const edited = pc.background !== pc.storyText
  return (
    <div className="creation-warning" role="alert">
      <p>
        The choices used to write this story have changed.{' '}
        {edited ? 'A new story is available, but it will replace the text you have written.' : 'A new story is available.'}
      </p>
      <Button type="button" variant="secondary" onClick={onReplace}>
        Use the new story
      </Button>
    </div>
  )
}

const freshStory = (pc: PlayerCharacter): Partial<PlayerCharacter> => {
  const story = generateStory(pc)
  return { background: story, storyText: story, storyKey: getStoryKey(pc) }
}

function StepStory({ pc, update }: StepProps) {
  const suggestion = generateStory(pc)
  return (
    <div className="creation-narrow">
      <StepIntro title="Why Your Character Is in Prison">
        Fort Breakstone guards a pass between Cyrodiil, the central province of the Empire, and Hammerfell, the land of
        the Redguards. The Empire uses it to hold prisoners it wants to be rid of quietly. In a few sentences, describe
        your character’s origin and the circumstances of their arrest. They may be guilty or innocent, and it is up to
        you whether to reveal the truth to the other players.
      </StepIntro>

      <StaleStory pc={pc} onReplace={() => update(freshStory(pc))} />

      <Field label="Your character’s story">
        <Textarea rows={10} value={pc.background} onChange={(e) => update({ background: e.target.value })} />
      </Field>
      {pc.background.trim() ? null : (
        <div className="creation-panel mb-8">
          <h3 className="creation-section-label">Suggested story based on your choices</h3>
          <p className="mb-4 whitespace-pre-line">{suggestion}</p>
          <Button type="button" variant="secondary" onClick={() => update(freshStory(pc))}>
            Use this story
          </Button>
        </div>
      )}

      <Field label="Lore" help="Lore is a field that your character knows particularly well through their profession, their family, or their travels. It gives +4 on rolls related to that subject. Choose a field from the list or invent your own. The Dwemer, who appear in the list, are a vanished people who built machines.">
        <Input
          list="creation-savoirs"
          value={pc.savoir}
          maxLength={60}
          placeholder="Dwemer, trade, war…"
          onChange={(e) => update({ savoir: e.target.value })}
        />
      </Field>
      <datalist id="creation-savoirs">
        {SAVOIRS.map((s) => (
          <option key={s} value={s} />
        ))}
      </datalist>
      <Field label="Goal" help="What your character wants to accomplish once free.">
        <Input
          value={pc.goal}
          maxLength={200}
          placeholder="Find the man who turned me in"
          onChange={(e) => update({ goal: e.target.value })}
        />
      </Field>
      <Field label="Fear" help="What your character dreads most. The GM may make use of it during play.">
        <Input
          value={pc.fear}
          maxLength={200}
          placeholder="Deep, dark water"
          onChange={(e) => update({ fear: e.target.value })}
        />
      </Field>
      <Field label="Bond with another player character" help="Your character may already know another member of the group, whom they met at the fort or before their arrest. Decide this with the player concerned, or leave this line blank.">
        <Input
          value={pc.bond}
          maxLength={200}
          placeholder="Brynja, in the next cell, shares her bread with me"
          onChange={(e) => update({ bond: e.target.value })}
        />
      </Field>
    </div>
  )
}

function StepGear({ pc, update }: StepProps) {
  const { confiscated } = pc
  const cls = deduceClass(pc.primarySkills, pc.secondarySkills)
  const example = CONFISCATED_BY_CLASS[cls.id]
  const set = (patch: Partial<typeof confiscated>) => update({ confiscated: { ...confiscated, ...patch } })

  return (
    <div className="creation-narrow">
      <StepIntro title="Your Confiscated Belongings">
        On arrival at the fort, your character had to hand over a weapon, a useful item, and a keepsake to the guards.
        These belongings are stored in the building, and there will be an opportunity to recover them during the first
        scenario. If your character wore armor or carried a shield, list it with the useful item. Light armor reduces
        the damage from each hit by 1. Heavy armor reduces it by 2, but it is noisy and makes dodging impossible.
      </StepIntro>
      <Field label="A weapon">
        <Input
          value={confiscated.weapon}
          maxLength={100}
          placeholder={example.weapon}
          onChange={(e) => set({ weapon: e.target.value })}
        />
      </Field>
      <Field label="Weapon type">
        <select
          className="ui-input"
          value={confiscated.weaponType}
          onChange={(e) => set({ weaponType: e.target.value as WeaponTypeId })}
        >
          {WEAPON_TYPES.map((w) => (
            <option key={w.id} value={w.id}>
              {w.name}, {w.damage} damage
            </option>
          ))}
        </select>
      </Field>
      <Field label="A useful item">
        <Input
          value={confiscated.item}
          maxLength={100}
          placeholder={example.item}
          onChange={(e) => set({ item: e.target.value })}
        />
      </Field>
      <Field label="A keepsake" help="An object with no market value to which your character is attached.">
        <Input
          value={confiscated.keepsake}
          maxLength={100}
          placeholder={example.keepsake}
          onChange={(e) => set({ keepsake: e.target.value })}
        />
      </Field>
      <Button type="button" variant="secondary" onClick={() => update({ confiscated: example })}>
        Use the examples
      </Button>
    </div>
  )
}

function Stepper({
  label,
  value,
  min = 0,
  max,
  onChange,
}: {
  label: string
  value: number
  min?: number
  max: number
  onChange: (value: number) => void
}) {
  return (
    <div className="creation-stepper" role="group" aria-label={label}>
      <span>{label}</span>
      <button type="button" aria-label={`${label}: subtract 1`} disabled={value <= min} onClick={() => onChange(value - 1)}>
        −
      </button>
      <output>
        {value} <small>of {max}</small>
      </output>
      <button type="button" aria-label={`${label}: add 1`} disabled={value >= max} onClick={() => onChange(value + 1)}>
        +
      </button>
    </div>
  )
}

function StepSheet({ pc, update, goToStory }: StepProps & { goToStory: () => void }) {
  const exportRef = useRef<HTMLDivElement>(null)
  const [exporting, setExporting] = useState(false)
  const [exportError, setExportError] = useState(false)
  const fileName = `sheet-${pc.name.trim().replace(/[^\p{L}\p{N}]+/gu, '-') || 'character'}`

  function handlePrint() {
    const previousTitle = document.title
    window.addEventListener('afterprint', () => (document.title = previousTitle), { once: true })
    document.title = fileName
    window.print()
  }

  async function handleDownload() {
    if (!exportRef.current) return
    setExporting(true)
    setExportError(false)
    // html2canvas mesure la ligne de base avec une image en ligne ; Tailwind les met en bloc et le texte descend.
    const baselineFix = document.createElement('style')
    baselineFix.textContent = 'body > div > img { display: inline !important; }'
    document.head.append(baselineFix)
    try {
      const { default: html2canvas } = await import('html2canvas')
      await document.fonts.ready
      const canvas = await html2canvas(exportRef.current, { backgroundColor: '#ffffff', scale: 2, logging: false })
      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'))
      if (!blob) throw new Error('Empty image')
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.download = `${fileName}.png`
      link.href = url
      link.click()
      setTimeout(() => URL.revokeObjectURL(url), 10_000)
    } catch {
      setExportError(true)
    } finally {
      baselineFix.remove()
      setExporting(false)
    }
  }

  const maxHealth = getMaxHealth(pc)
  const maxMagic = getMaxMagic(pc)

  return (
    <>
      <div className="creation-sheet-head">
        <StepIntro title="Your Character Sheet">
          Your character is ready. Print the sheet or download it so that you can bring it to the first session. It also
          remains saved in this browser, on this device, and you can edit it between sessions.
        </StepIntro>
        <div className="creation-choices">
          <Button type="button" onClick={handlePrint}>
            Print
          </Button>
          <Button type="button" variant="secondary" onClick={handleDownload} disabled={exporting}>
            {exporting ? 'Creating image…' : 'Download image'}
          </Button>
        </div>
        {exportError ? (
          <p role="alert">The image could not be created. Click “Print,” then choose “Save as PDF.”</p>
        ) : null}
      </div>

      {isStoryStale(pc) ? (
        <div className="creation-warning" role="alert">
          <p>Your character’s story no longer matches your choices.</p>
          <Button type="button" variant="secondary" onClick={goToStory}>
            Review the story
          </Button>
        </div>
      ) : null}

      <div className="creation-sheet">
        <div className="creation-editor">
          <details open>
            <summary>During Play</summary>
            <Stepper
              label="Health"
              value={Math.min(pc.health ?? maxHealth, maxHealth)}
              max={maxHealth}
              onChange={(health) => update({ health })}
            />
            {maxMagic > 0 ? (
              <Stepper
                label="Magicka"
                value={Math.min(pc.magic ?? maxMagic, maxMagic)}
                max={maxMagic}
                onChange={(magic) => update({ magic })}
              />
            ) : null}
            <Stepper label="Wounds" value={pc.wounds} max={3} onChange={(wounds) => update({ wounds })} />
            <Field label="Gold">
              <Input
                type="number"
                inputMode="numeric"
                min={0}
                value={pc.gold || ''}
                placeholder="0"
                onChange={(e) => update({ gold: Math.max(0, Math.trunc(Number(e.target.value)) || 0) })}
              />
            </Field>
            <Field label="Notes">
              <Textarea rows={4} value={pc.notes} onChange={(e) => update({ notes: e.target.value })} />
            </Field>
          </details>

          <details>
            <summary>Equipment Worn</summary>
            <p className="ui-field-help mb-3">
              Leave these lines blank at the start of the campaign, because your character’s belongings have been
              confiscated. Fill them in when your character recovers a weapon or armor.
            </p>
            {EQUIPMENT_SLOTS.map((slot) => (
              <Field key={slot.id} label={slot.name}>
                <Input
                  value={pc.equipment[slot.id] ?? ''}
                  maxLength={100}
                  placeholder={slot.hint}
                  onChange={(e) => update({ equipment: { ...pc.equipment, [slot.id]: e.target.value } })}
                />
              </Field>
            ))}
          </details>

          <details>
            <summary>Bag</summary>
            {pc.inventory.map((item, i) => {
              const set = (patch: Partial<typeof item>) =>
                update({ inventory: pc.inventory.map((it, j) => (j === i ? { ...it, ...patch } : it)) })
              return (
                <div key={i} className="creation-row">
                  <Input
                    aria-label={`Item ${i + 1}`}
                    value={item.name}
                    maxLength={100}
                    onChange={(e) => set({ name: e.target.value })}
                  />
                  <Input
                    aria-label={`Quantity of item ${i + 1}`}
                    type="number"
                    inputMode="numeric"
                    min={0}
                    value={item.quantity || ''}
                    onChange={(e) => set({ quantity: Math.max(0, Math.trunc(Number(e.target.value)) || 0) })}
                  />
                  <button
                    type="button"
                    aria-label={`Remove item ${i + 1}`}
                    onClick={() => update({ inventory: pc.inventory.filter((_, j) => j !== i) })}
                  >
                    ×
                  </button>
                </div>
              )
            })}
            <Button
              type="button"
              variant="secondary"
              onClick={() => update({ inventory: [...pc.inventory, { name: '', quantity: 1 }] })}
            >
              Add an item
            </Button>
          </details>

          <details>
            <summary>Spells</summary>
            <p className="ui-field-help mb-3">
              Your character knows all the minor and major spells of every school in which they have at least +1. Use this
              space for the spells they cast most often and for any spells you have invented.
            </p>
            {pc.spells.map((spell, i) => (
              <div key={i} className="creation-row">
                <Input
                  aria-label={`Spell ${i + 1}`}
                  value={spell}
                  maxLength={100}
                  placeholder="Firebolt, Destruction, minor"
                  onChange={(e) => update({ spells: pc.spells.map((s, j) => (j === i ? e.target.value : s)) })}
                />
                <button
                  type="button"
                  aria-label={`Remove spell ${i + 1}`}
                  onClick={() => update({ spells: pc.spells.filter((_, j) => j !== i) })}
                >
                  ×
                </button>
              </div>
            ))}
            <Button type="button" variant="secondary" onClick={() => update({ spells: [...pc.spells, ''] })}>
              Add a spell
            </Button>
          </details>

          <details>
            <summary>Advancement</summary>
            <p className="ui-field-help mb-3">
              At the end of each scenario, your character gains +1 in a skill that proved decisive during the session, or
              in their field of Lore. The campaign has four acts, and the end of each one grants an additional +1 in a
              skill. The maximum is 5 during Act I, 6 during Act II, 8 during Act III, and 10 during Act IV.
            </p>
            {SKILLS.map((s) => {
              const gained = pc.progress[s.id] ?? 0
              const value = getSkillValue(pc, s.id)
              return (
                <Stepper
                  key={s.id}
                  label={s.name}
                  value={value}
                  min={value - gained}
                  max={SKILL_CAP}
                  onChange={(next) => update({ progress: { ...pc.progress, [s.id]: gained + next - value } })}
                />
              )
            })}
            <Stepper
              label={pc.savoir.trim() ? `Lore: ${pc.savoir.trim()}` : 'Lore'}
              value={4 + pc.savoirProgress}
              min={4}
              max={SKILL_CAP}
              onChange={(next) => update({ savoirProgress: next - 4 })}
            />
          </details>
        </div>

        <div className="creation-preview">
          <CharacterSheet character={pc} />
          <CharacterSheetPage2 character={pc} />
        </div>
      </div>

      {/* Copie au format A4, hors écran : elle sert à l'impression et à l'image, quelle que soit la taille du téléphone. */}
      {createPortal(
        <div id="character-sheet-print" ref={exportRef} aria-hidden="true">
          <CharacterSheet character={pc} />
          <CharacterSheetPage2 character={pc} />
        </div>,
        document.body
      )}
    </>
  )
}
