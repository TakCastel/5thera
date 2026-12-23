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
      return pc.name.trim() ? null : 'Give your character a name to continue.'
    case 'race':
      return getSubRacesForRace(pc.raceId).length > 0 && !pc.subRaceId ? 'Choose a lineage as well to continue.' : null
    case 'majors':
      return missing(3 - pc.primarySkills.length, 'major')
    case 'minors':
      return missing(3 - pc.secondarySkills.length, 'minor')
    case 'story':
      return pc.background.trim() ? null : 'Tell how your character was arrested, or use the suggested story.'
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
        <h1>Create a character</h1>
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
          {pc.name.trim() ? `${pc.name.trim()}’s sheet` : 'The current sheet'} will be erased for good. To keep it,
          print it or download it first at the last step.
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
      <StepIntro title="Your character’s name">
        When the story begins, your character is locked up in Fort Breakstone, a prison lost in the mountains. On the
        evening they arrived, a guard opened a big register, dipped his quill, and asked for a name. What did your
        character answer? Start there, and you’ll discover the rest step by step. It takes about fifteen minutes. You
        can go back at any time.
      </StepIntro>
      <Field label="Character name">
        <Input value={pc.name} maxLength={60} onChange={(e) => update({ name: e.target.value })} autoComplete="off" />
      </Field>
      <fieldset className="ui-field">
        <legend className="ui-field-label">When we talk about your character, we’ll say</legend>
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
      <StepIntro title="Your character’s people">
        The story takes place in Tamriel, a continent where humans, elves, cat-folk, and lizard-folk brush past one
        another in the same markets, with very old wars between them. Your character’s people determines their
        homeland, their reputation with everyone else, and their trait, a small advantage in the game. Some peoples
        have several lineages, meaning different families or regions: choose yours. The bottom of the list is for very
        rare peoples, and you need to talk to your GM, the game master, before choosing one.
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
                A roll means throwing a twenty-sided die when your character could fail. You add their level in the
                skill being used, from 0 to 4 at the start of the game. So +4 is a big advantage, and a reroll gives
                you a second chance. A session is one evening of play, and a scene is one moment in the story. Health
                is your character’s hit points.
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
      <StepIntro title={isMajors ? 'Your three major skills' : 'Your three minor skills'}>
        {isMajors
          ? 'Jumping from one roof to another, lying to an officer, closing a wound: for every difficult action, you roll the twenty-sided die, the d20, and add a skill level. Choose your character’s three specialties here. They will have +4 in each. Take at least one for fighting, such as Melee Combat, Archery, or Destruction.'
          : 'Your character has picked up other things along the way. Choose three more skills, and they will have +2 in each. If they don’t have Defense or Athletics yet, take one of the two, because those are the skills for avoiding blows. The last nine will stay at 0. Your character can still try them, except for the five schools of magic: at 0, their spells are off limits.'}
      </StepIntro>
      <p className="creation-count" role="status">
        <b>{chosen.length} of 3</b>
        {full ? '. To swap one, uncheck it first.' : null}
      </p>

      {cls ? (
        <div className="creation-panel mb-6">
          <h3 className="creation-section-label">Suggested class: {getClassName(cls, pc.pronoun)}</h3>
          <p className="mb-3">{cls.description}</p>
          <Field
            label="Change the class name"
            help="The class is your character’s profession, worked out from their six skills. If the name doesn’t fit, write your own here."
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
        Your character has changed since this story was written.{' '}
        {edited ? 'A new story is ready, but it will erase your own text.' : 'The text no longer matches your choices.'}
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
      <StepIntro title="Why your character is in prison">
        Fort Breakstone guards a forgotten pass between Cyrodiil, the province at the center of the Empire, and
        Hammerfell, the land of the Redguards. The Empire sends its inconvenient prisoners there, and your character
        is one of them. In a few sentences, tell where they come from and how they were arrested. They may be guilty,
        or the real culprit may be sleeping soundly at home. You can tell the other players, or wait for them to ask.
      </StepIntro>

      <StaleStory pc={pc} onReplace={() => update(freshStory(pc))} />

      <Field label="Their story">
        <Textarea rows={10} value={pc.background} onChange={(e) => update({ background: e.target.value })} />
      </Field>
      {pc.background.trim() ? null : (
        <div className="creation-panel mb-8">
          <h3 className="creation-section-label">A ready-made story, based on your choices</h3>
          <p className="mb-4 whitespace-pre-line">{suggestion}</p>
          <Button type="button" variant="secondary" onClick={() => update(freshStory(pc))}>
            Use this story
          </Button>
        </div>
      )}

      <Field label="Lore" help="This is your character’s field of expertise, learned on the job, from family, or from bad company. It adds +4 to rolls on that subject. Choose from the list or make up your own. The Dwemer, at the top of the list, are a vanished people who built machines.">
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
      <Field label="Goal" help="If the cell door opened tonight, where would your character go first?">
        <Input
          value={pc.goal}
          maxLength={200}
          placeholder="Find the man who turned me in"
          onChange={(e) => update({ goal: e.target.value })}
        />
      </Field>
      <Field label="Fear" help="What keeps your character awake at night? The GM will read this line and may use it during the game.">
        <Input
          value={pc.fear}
          maxLength={200}
          placeholder="Deep, dark water"
          onChange={(e) => update({ fear: e.target.value })}
        />
      </Field>
      <Field label="Bond with another player character" help="In a prison, people talk through the walls, and your character may already know someone in the group. Work it out with the other player, or leave this line blank for now.">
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
      <StepIntro title="Your confiscated belongings">
        Your character starts the story with empty pockets. On the evening they arrived, the guards made them lay
        their weapon, a useful item, and a keepsake on a table, and took it all away. Those belongings are still
        somewhere in the fort, and your character can try to get them back. List them here. If your character wore
        armor or carried a shield, write it down with the useful item. Light armor takes 1 damage off every hit. Heavy
        armor takes off 2, but it’s noisy and you can’t dodge in it.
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
      <Field label="A keepsake" help="Something worthless that your character would take risks for.">
        <Input
          value={confiscated.keepsake}
          maxLength={100}
          placeholder={example.keepsake}
          onChange={(e) => set({ keepsake: e.target.value })}
        />
      </Field>
      <Button type="button" variant="secondary" onClick={() => update({ confiscated: example })}>
        Fill in with the examples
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
        <StepIntro title="Your character sheet">
          Your character is ready and waiting behind bars for the game to begin. Print the sheet or download it, and
          bring it to the first session. It also stays saved in this browser, on this device, so you can come back and change
          it between sessions.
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
          <p role="alert">The image couldn’t be created. Click “Print” instead, then choose “Save as PDF.”</p>
        ) : null}
      </div>

      {isStoryStale(pc) ? (
        <div className="creation-warning" role="alert">
          <p>Your character has changed, and their story no longer matches your choices.</p>
          <Button type="button" variant="secondary" onClick={goToStory}>
            Review their story
          </Button>
        </div>
      ) : null}

      <div className="creation-sheet">
        <div className="creation-editor">
          <details open>
            <summary>During the game</summary>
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
            <summary>Equipment worn</summary>
            <p className="ui-field-help mb-3">
              At the start of the story, leave these lines blank, because your belongings have been confiscated. Fill
              them in as soon as your character gets hold of a weapon or armor.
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
              Your character knows all the minor and major spells of any school where they have at least +1. Just
              write down your favorites, or your own inventions.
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
              Your character improves with experience. At the end of each scenario, add +1 to a skill that made the
              difference that evening, or to your field of Lore. The campaign has four acts, and the end of each act
              gives you another +1 in a skill. The maximum rises with the acts: 5 during Act I, 6 during Act II, 8
              during Act III, and 10 during Act IV.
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
