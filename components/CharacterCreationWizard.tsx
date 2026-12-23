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
  { id: 'name', title: 'Identité' },
  { id: 'race', title: 'Origine' },
  { id: 'majors', title: 'Majeures' },
  { id: 'minors', title: 'Mineures' },
  { id: 'story', title: 'Histoire' },
  { id: 'gear', title: 'Affaires' },
  { id: 'sheet', title: 'Fiche' },
] as const

type StepId = (typeof STEPS)[number]['id']

/** Ce qui empêche de quitter une étape, ou null si elle est complète. */
function getProblem(step: StepId, pc: PlayerCharacter): string | null {
  switch (step) {
    case 'name':
      return pc.name.trim() ? null : 'Donnez un nom à votre personnage pour continuer.'
    case 'race':
      return getSubRacesForRace(pc.raceId).length > 0 && !pc.subRaceId ? 'Choisissez aussi une lignée pour continuer.' : null
    case 'majors':
      return missing(3 - pc.primarySkills.length, 'majeure')
    case 'minors':
      return missing(3 - pc.secondarySkills.length, 'mineure')
    case 'story':
      return pc.background.trim() ? null : 'Écrivez pourquoi votre personnage est en prison, ou prenez le récit proposé.'
    default:
      return null
  }
}

function missing(count: number, word: string): string | null {
  if (count <= 0) return null
  return `Il reste ${count} compétence${count > 1 ? 's' : ''} ${word}${count > 1 ? 's' : ''} à choisir.`
}

const canGoTo = (index: number, pc: PlayerCharacter) => STEPS.slice(0, index).every((s) => !getProblem(s.id, pc))

const STORAGE_KEY = 'creation-kit-wizard'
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
        <Link href="/">Retour à l’accueil</Link>
        <h1>Créer un personnage</h1>
        <button type="button" onClick={() => confirmRef.current?.showModal()}>
          Nouveau personnage
        </button>
      </header>

      <div className="creation-body">
        <nav className="creation-steps" aria-label="Étapes">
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
              Précédent
            </Button>
          ) : null}
          <Button type="button" disabled={problem !== null} onClick={() => goTo(stepIndex + 1)}>
            {stepIndex === STEPS.length - 2 ? 'Voir la fiche' : 'Suivant'}
          </Button>
        </footer>
      )}

      <dialog ref={confirmRef} className="creation-dialog" aria-labelledby="creation-dialog-title">
        <h2 id="creation-dialog-title">Recommencer avec un nouveau personnage ?</h2>
        <p>
          {pc.name.trim() ? `Cette fiche, au nom de ${pc.name.trim()},` : 'La fiche en cours'} sera effacée et vous ne
          pourrez pas la récupérer. Si vous voulez la garder, allez d’abord à la dernière étape pour l’imprimer ou la
          télécharger.
        </p>
        <div>
          <Button type="button" variant="secondary" onClick={() => confirmRef.current?.close()}>
            Garder ce personnage
          </Button>
          <Button type="button" onClick={startOver}>
            Effacer et recommencer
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
      <StepIntro title="Le nom de votre personnage">
        Vous allez créer le personnage que vous jouerez pendant toute la campagne, c’est-à-dire toute l’histoire, soirée
        après soirée. Ça prend un quart d’heure, et vous
        pourrez revenir en arrière à tout moment. Au début de l’histoire, il est en prison. Imaginez un garde qui ouvre
        son registre et qui lui demande son nom. Qu’est-ce qu’il répond ?
      </StepIntro>
      <Field label="Nom du personnage">
        <Input value={pc.name} maxLength={60} onChange={(e) => update({ name: e.target.value })} autoComplete="off" />
      </Field>
      <fieldset className="ui-field">
        <legend className="ui-field-label">Pour parler de votre personnage, on dira</legend>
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
      <StepIntro title="Le peuple de votre personnage">
        L’histoire se passe en Tamriel, un continent où vivent des humains, des elfes, des hommes-chats et des
        hommes-lézards. Choisissez le peuple qui vous donne envie. Certains ont plusieurs lignées, c’est-à-dire
        plusieurs familles ou plusieurs régions, et il faudra en choisir une. Chaque peuple a aussi un trait, un petit
        avantage qui vous servira pendant la partie. Quand un trait marche « une fois par séance », ça veut dire une fois
        par soirée de jeu. En bas de la liste, il y a des peuples très rares. Pour ceux-là,
        demandez d’abord à votre MJ, le maître du jeu. C’est la personne qui raconte l’histoire.
      </StepIntro>
      <div className="creation-race">
        <div className="md:hidden">
          <Field label="Peuple">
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
                <legend className="ui-field-label">Lignée</legend>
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
              <h4 className="creation-section-label">Trait : {race.trait.name}</h4>
              <p>{race.trait.rule}</p>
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
      <StepIntro title={isMajors ? 'Vos trois compétences majeures' : 'Vos trois compétences mineures'}>
        {isMajors
          ? 'Quand votre personnage essaie quelque chose de difficile, vous lancez un dé à vingt faces, le d20, et vous ajoutez votre niveau dans la compétence qui sert. Choisissez ici les trois compétences où il est vraiment bon. Il aura +4 dans chacune. Pensez à en prendre au moins une pour vous battre, comme Combat au contact, Archerie ou Destruction.'
          : 'Choisissez maintenant trois autres compétences, où votre personnage se débrouille. Il aura +2 dans chacune. Si vous n’avez encore ni Défense ni Athlétisme, prenez-en une, elle sert à éviter les coups. Les neuf compétences qui restent seront à 0. Vous pourrez quand même les essayer pendant la partie, sauf la magie : à 0 dans une école, on ne peut pas lancer ses sorts.'}
      </StepIntro>
      <p className="creation-count" role="status">
        <b>{chosen.length} sur 3</b>
        {full ? '. Si vous voulez en changer, décochez-en une d’abord.' : null}
      </p>

      {cls ? (
        <div className="creation-panel mb-6">
          <h3 className="creation-section-label">Classe proposée : {getClassName(cls, pc.pronoun)}</h3>
          <p className="mb-3">{cls.description}</p>
          <Field
            label="Changer le nom de la classe"
            help="La classe résume ce que votre personnage sait faire. L’outil la trouve à partir de vos six compétences. Si le nom ne vous plaît pas, écrivez le vôtre ici."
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
                    {taken ? <small>déjà en {isMajors ? 'mineure' : 'majeure'}</small> : null}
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
        Vous avez changé votre personnage depuis que ce récit a été écrit.{' '}
        {edited ? 'Vous pouvez prendre un nouveau récit, mais ce que vous avez écrit vous-même sera effacé.' : 'Le texte ne correspond plus à vos choix.'}
      </p>
      <Button type="button" variant="secondary" onClick={onReplace}>
        Prendre le nouveau récit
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
      <StepIntro title="Pourquoi votre personnage est en prison">
        Au début de la campagne, tous les personnages sont enfermés dans un vieux fort de montagne. Il se trouve à la
        frontière entre deux pays, Cyrodiil, au centre de l’Empire, et Lenclume, le pays des Rougegardes. Racontez en
        quelques phrases ce que le vôtre a fait avant et comment on l’a arrêté. Il est peut-être coupable, ou alors
        c’est une erreur. À vous de choisir.
      </StepIntro>

      <StaleStory pc={pc} onReplace={() => update(freshStory(pc))} />

      <Field label="Son histoire">
        <Textarea rows={10} value={pc.background} onChange={(e) => update({ background: e.target.value })} />
      </Field>
      {pc.background.trim() ? null : (
        <div className="creation-panel mb-8">
          <h3 className="creation-section-label">Une histoire toute prête si vous n’avez pas d’idée</h3>
          <p className="mb-4">{suggestion}</p>
          <Button type="button" variant="secondary" onClick={() => update(freshStory(pc))}>
            Prendre ce récit
          </Button>
        </div>
      )}

      <Field label="Savoir" help="C’est un sujet que votre personnage connaît très bien, grâce à son métier ou à sa famille. Quand il faudra s’y connaître, vous ajouterez +4 à votre jet. Choisissez dans la liste ou inventez le vôtre. Les Dwemers, par exemple, sont un peuple disparu qui construisait des machines.">
        <Input
          list="creation-savoirs"
          value={pc.savoir}
          maxLength={60}
          placeholder="Dwemers, commerce, guerre…"
          onChange={(e) => update({ savoir: e.target.value })}
        />
      </Field>
      <datalist id="creation-savoirs">
        {SAVOIRS.map((s) => (
          <option key={s} value={s} />
        ))}
      </datalist>
      <Field label="But" help="S’il sort de prison, qu’est-ce que votre personnage fera en premier ?">
        <Input
          value={pc.goal}
          maxLength={200}
          placeholder="Retrouver l’homme qui m’a dénoncé"
          onChange={(e) => update({ goal: e.target.value })}
        />
      </Field>
      <Field label="Peur" help="Qu’est-ce qui fait vraiment peur à votre personnage ? Le MJ, la personne qui raconte l’histoire, pourra s’en servir.">
        <Input
          value={pc.fear}
          maxLength={200}
          placeholder="L’eau noire, quand on ne voit pas le fond"
          onChange={(e) => update({ fear: e.target.value })}
        />
      </Field>
      <Field label="Lien avec un autre personnage joueur" help="Votre personnage connaît peut-être déjà quelqu’un dans le groupe. Mettez-vous d’accord avec l’autre joueur. Si vous ne savez pas encore, laissez vide.">
        <Input
          value={pc.bond}
          maxLength={200}
          placeholder="Brynja, dans la cellule d’à côté, partage son pain avec moi"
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
      <StepIntro title="Ce que les gardes vous ont pris">
        Votre personnage commence l’histoire les poches vides. Quand il est arrivé en prison, les gardes lui ont pris
        trois choses, une arme, un objet utile et un souvenir. Elles sont rangées quelque part dans le fort, et il
        pourra essayer d’aller les chercher. Écrivez ici ce que c’était.
        S’il portait une armure ou un bouclier, notez-les avec l’objet utile. Une armure légère retire 1 dégât à chaque
        coup reçu. Une armure lourde en retire 2, mais elle fait du bruit et elle empêche d’esquiver.
      </StepIntro>
      <Field label="Une arme">
        <Input
          value={confiscated.weapon}
          maxLength={100}
          placeholder={example.weapon}
          onChange={(e) => set({ weapon: e.target.value })}
        />
      </Field>
      <Field label="Type d’arme">
        <select
          className="ui-input"
          value={confiscated.weaponType}
          onChange={(e) => set({ weaponType: e.target.value as WeaponTypeId })}
        >
          {WEAPON_TYPES.map((w) => (
            <option key={w.id} value={w.id}>
              {w.name}, {w.damage} de dégâts
            </option>
          ))}
        </select>
      </Field>
      <Field label="Un objet utile">
        <Input
          value={confiscated.item}
          maxLength={100}
          placeholder={example.item}
          onChange={(e) => set({ item: e.target.value })}
        />
      </Field>
      <Field label="Un souvenir" help="C’est un objet qui ne vaut pas d’argent, mais votre personnage y tient beaucoup.">
        <Input
          value={confiscated.keepsake}
          maxLength={100}
          placeholder={example.keepsake}
          onChange={(e) => set({ keepsake: e.target.value })}
        />
      </Field>
      <Button type="button" variant="secondary" onClick={() => update({ confiscated: example })}>
        Remplir avec les exemples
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
      <button type="button" aria-label={`${label} : retirer 1`} disabled={value <= min} onClick={() => onChange(value - 1)}>
        −
      </button>
      <output>
        {value} <small>sur {max}</small>
      </output>
      <button type="button" aria-label={`${label} : ajouter 1`} disabled={value >= max} onClick={() => onChange(value + 1)}>
        +
      </button>
    </div>
  )
}

function StepSheet({ pc, update, goToStory }: StepProps & { goToStory: () => void }) {
  const exportRef = useRef<HTMLDivElement>(null)
  const [exporting, setExporting] = useState(false)
  const [exportError, setExportError] = useState(false)
  const fileName = `fiche-${pc.name.trim().replace(/[^\p{L}\p{N}]+/gu, '-') || 'personnage'}`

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
      if (!blob) throw new Error('Image vide')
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
        <StepIntro title="Votre fiche de personnage">
          Et voilà, votre personnage est prêt. Imprimez sa fiche ou téléchargez-la, et apportez-la le jour de la partie.
          Elle reste aussi enregistrée dans ce navigateur, sur cet appareil. Vous pourrez donc revenir la modifier
          entre deux séances.
        </StepIntro>
        <div className="creation-choices">
          <Button type="button" onClick={handlePrint}>
            Imprimer
          </Button>
          <Button type="button" variant="secondary" onClick={handleDownload} disabled={exporting}>
            {exporting ? 'Image en cours…' : 'Télécharger l’image'}
          </Button>
        </div>
        {exportError ? (
          <p role="alert">L’image n’a pas pu être créée. Vous pouvez cliquer sur « Imprimer », puis choisir « Enregistrer en PDF ».</p>
        ) : null}
      </div>

      {isStoryStale(pc) ? (
        <div className="creation-warning" role="alert">
          <p>Vous avez changé votre personnage, et son histoire ne correspond plus à vos choix.</p>
          <Button type="button" variant="secondary" onClick={goToStory}>
            Revoir son histoire
          </Button>
        </div>
      ) : null}

      <div className="creation-sheet">
        <div className="creation-editor">
          <details open>
            <summary>Pendant la partie</summary>
            <Stepper
              label="Santé"
              value={Math.min(pc.health ?? maxHealth, maxHealth)}
              max={maxHealth}
              onChange={(health) => update({ health })}
            />
            {maxMagic > 0 ? (
              <Stepper
                label="Magie"
                value={Math.min(pc.magic ?? maxMagic, maxMagic)}
                max={maxMagic}
                onChange={(magic) => update({ magic })}
              />
            ) : null}
            <Stepper label="Blessures" value={pc.wounds} max={3} onChange={(wounds) => update({ wounds })} />
            <Field label="Or">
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
            <summary>Équipement porté</summary>
            <p className="ui-field-help mb-3">
              Laissez tout vide au début de l’histoire, puisque les gardes ont pris vos affaires. Vous remplirez ces
              lignes quand votre personnage retrouvera une arme ou une armure.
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
            <summary>Sac</summary>
            {pc.inventory.map((item, i) => {
              const set = (patch: Partial<typeof item>) =>
                update({ inventory: pc.inventory.map((it, j) => (j === i ? { ...it, ...patch } : it)) })
              return (
                <div key={i} className="creation-row">
                  <Input
                    aria-label={`Objet ${i + 1}`}
                    value={item.name}
                    maxLength={100}
                    onChange={(e) => set({ name: e.target.value })}
                  />
                  <Input
                    aria-label={`Quantité de l’objet ${i + 1}`}
                    type="number"
                    inputMode="numeric"
                    min={0}
                    value={item.quantity || ''}
                    onChange={(e) => set({ quantity: Math.max(0, Math.trunc(Number(e.target.value)) || 0) })}
                  />
                  <button
                    type="button"
                    aria-label={`Retirer l’objet ${i + 1}`}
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
              Ajouter un objet
            </Button>
          </details>

          <details>
            <summary>Sorts</summary>
            <p className="ui-field-help mb-3">
              Votre personnage connaît tous les sorts mineurs et majeurs des écoles où il a au moins +1. Vous n’êtes pas
              obligé de les noter. Écrivez seulement ceux que vous voulez retrouver vite, ou ceux que vous inventez.
            </p>
            {pc.spells.map((spell, i) => (
              <div key={i} className="creation-row">
                <Input
                  aria-label={`Sort ${i + 1}`}
                  value={spell}
                  maxLength={100}
                  placeholder="Flammes, Destruction, mineur"
                  onChange={(e) => update({ spells: pc.spells.map((s, j) => (j === i ? e.target.value : s)) })}
                />
                <button
                  type="button"
                  aria-label={`Retirer le sort ${i + 1}`}
                  onClick={() => update({ spells: pc.spells.filter((_, j) => j !== i) })}
                >
                  ×
                </button>
              </div>
            ))}
            <Button type="button" variant="secondary" onClick={() => update({ spells: [...pc.spells, ''] })}>
              Ajouter un sort
            </Button>
          </details>

          <details>
            <summary>Progression</summary>
            <p className="ui-field-help mb-3">
              Votre personnage devient plus fort au fil de la campagne. À la fin de chaque scénario, choisissez une
              compétence qui lui a servi dans un moment important et ajoutez-lui +1. La campagne est découpée en quatre
              actes. À la fin de chaque acte, vous ajoutez encore +1 à une compétence. Il y a un maximum à ne pas
              dépasser : 5 pendant l’acte I, 6 pendant l’acte II, 8 pendant l’acte III et 10 pendant l’acte IV.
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
