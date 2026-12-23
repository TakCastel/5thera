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
      return pc.background.trim() ? null : 'Racontez l’arrestation de votre personnage ou utilisez le récit proposé.'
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
          {pc.name.trim() ? `Cette fiche, au nom de ${pc.name.trim()},` : 'La fiche en cours'} sera
          définitivement effacée. Pour la conserver, imprimez-la ou téléchargez-la d’abord à la dernière étape.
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
        Au début de la campagne, votre personnage est détenu à Fort Brisegrès, une forteresse impériale isolée dans les
        montagnes. Les étapes suivantes déterminent son peuple, ses compétences, son histoire et ses affaires. La
        création demande environ un quart d’heure, et vous pouvez revenir à tout moment sur une étape précédente.
        Commencez par lui donner un nom.
      </StepIntro>
      <Field label="Nom du personnage">
        <Input value={pc.name} maxLength={60} onChange={(e) => update({ name: e.target.value })} autoComplete="off" />
      </Field>
      <fieldset className="ui-field">
        <legend className="ui-field-label">Pronom employé pour votre personnage</legend>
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
        La campagne se déroule en Tamriel, un continent que se partagent des humains, des elfes et des peuples à
        l’apparence de félins ou de lézards. Le peuple de votre personnage détermine son origine, la réputation dont il
        jouit auprès des autres et son trait, un avantage utilisable pendant la partie. Certains peuples se divisent en
        lignées, parmi lesquelles vous devez choisir. Les peuples placés à la fin de la liste sont très rares et
        demandent l’accord du MJ, le maître du jeu.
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
              <p className="ui-field-help mt-3">
                Un jet se fait avec un dé à vingt faces, lorsque l’issue d’une action est incertaine. On ajoute au résultat le
                niveau de la compétence utilisée, compris entre 0 et 4 au début de la campagne. Relancer un jet permet de
                lancer le dé une seconde fois. Une séance correspond à une soirée de jeu, et une scène à un moment de
                l’histoire. La Santé représente les points de vie.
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
      <StepIntro title={isMajors ? 'Vos trois compétences majeures' : 'Vos trois compétences mineures'}>
        {isMajors
          ? 'Pour chaque action difficile, vous lancez un dé à vingt faces, le d20, et vous ajoutez le niveau de la compétence correspondante. Les trois compétences majeures sont les spécialités de votre personnage, qui obtient +4 dans chacune d’elles. Choisissez au moins une compétence d’attaque, comme Combat au contact, Archerie ou Destruction.'
          : 'Les trois compétences mineures complètent la formation de votre personnage, qui obtient +2 dans chacune d’elles. S’il ne possède encore ni Défense ni Athlétisme, choisissez l’une des deux, car elles servent à éviter les coups. Les neuf autres compétences restent à 0. Il peut tout de même les utiliser, à l’exception des cinq écoles de magie, dont les sorts lui sont alors interdits.'}
      </StepIntro>
      <p className="creation-count" role="status">
        <b>{chosen.length} sur 3</b>
        {full ? '. Pour changer votre choix, décochez d’abord une compétence.' : null}
      </p>

      {cls ? (
        <div className="creation-panel mb-6">
          <h3 className="creation-section-label">Classe proposée : {getClassName(cls, pc.pronoun)}</h3>
          <p className="mb-3">{cls.description}</p>
          <Field
            label="Changer le nom de la classe"
            help="La classe résume le métier de votre personnage d’après ses six compétences. Vous pouvez remplacer ce nom par celui de votre choix."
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
        Les choix qui ont servi à écrire ce récit ont été modifiés.{' '}
        {edited ? 'Un nouveau récit est disponible, mais il remplacera le texte que vous avez écrit.' : 'Un nouveau récit est disponible.'}
      </p>
      <Button type="button" variant="secondary" onClick={onReplace}>
        Utiliser le nouveau récit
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
        Fort Brisegrès garde un col entre Cyrodiil, la province centrale de l’Empire, et Lenclume, le pays des Rougegardes.
        L’Empire y enferme les prisonniers dont il veut se débarrasser sans bruit. Décrivez en quelques phrases
        l’origine de votre personnage et les circonstances de son arrestation. Il peut être coupable ou innocent, et
        vous êtes libre de révéler ou non la vérité aux autres joueurs.
      </StepIntro>

      <StaleStory pc={pc} onReplace={() => update(freshStory(pc))} />

      <Field label="Son histoire">
        <Textarea rows={10} value={pc.background} onChange={(e) => update({ background: e.target.value })} />
      </Field>
      {pc.background.trim() ? null : (
        <div className="creation-panel mb-8">
          <h3 className="creation-section-label">Récit proposé d’après vos choix</h3>
          <p className="mb-4 whitespace-pre-line">{suggestion}</p>
          <Button type="button" variant="secondary" onClick={() => update(freshStory(pc))}>
            Utiliser ce récit
          </Button>
        </div>
      )}

      <Field label="Savoir" help="Le Savoir est un domaine que votre personnage connaît particulièrement bien, par son métier, sa famille ou ses voyages. Il donne +4 aux jets qui portent sur ce sujet. Choisissez un domaine dans la liste ou inventez le vôtre. Les Dwemers, qui y figurent, sont un peuple disparu de bâtisseurs de machines.">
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
      <Field label="But" help="Ce que votre personnage veut accomplir une fois libre.">
        <Input
          value={pc.goal}
          maxLength={200}
          placeholder="Retrouver l’homme qui m’a dénoncé"
          onChange={(e) => update({ goal: e.target.value })}
        />
      </Field>
      <Field label="Peur" help="Ce que votre personnage redoute le plus. Le MJ peut s’en servir pendant la partie.">
        <Input
          value={pc.fear}
          maxLength={200}
          placeholder="L’eau noire et profonde"
          onChange={(e) => update({ fear: e.target.value })}
        />
      </Field>
      <Field label="Lien avec un autre personnage joueur" help="Votre personnage peut déjà connaître un autre membre du groupe, rencontré au fort ou avant son arrestation. Décidez-en avec le joueur concerné, ou laissez cette ligne vide.">
        <Input
          value={pc.bond}
          maxLength={200}
          placeholder="Brynja, ma voisine de cellule, partage son pain avec moi"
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
      <StepIntro title="Vos affaires confisquées">
        À son arrivée au fort, votre personnage a dû remettre aux gardes une arme, un objet utile et un souvenir. Ces
        affaires sont conservées dans le bâtiment, et il aura l’occasion de les récupérer au cours du premier scénario.
        S’il portait une armure ou un bouclier, notez-les avec l’objet utile. Une armure légère réduit de 1 les dégâts de
        chaque coup reçu. Une armure lourde les réduit de 2, mais elle est bruyante et empêche d’esquiver.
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
      <Field label="Un souvenir" help="Un objet sans valeur marchande, auquel votre personnage est attaché.">
        <Input
          value={confiscated.keepsake}
          maxLength={100}
          placeholder={example.keepsake}
          onChange={(e) => set({ keepsake: e.target.value })}
        />
      </Field>
      <Button type="button" variant="secondary" onClick={() => update({ confiscated: example })}>
        Utiliser les exemples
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
          Votre personnage est prêt. Imprimez sa fiche ou téléchargez-la pour l’apporter à la première séance. Elle reste
          également enregistrée dans ce navigateur, sur cet appareil, et vous pouvez la modifier entre deux séances.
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
          <p role="alert">La création de l’image a échoué. Cliquez sur « Imprimer », puis choisissez « Enregistrer en PDF ».</p>
        ) : null}
      </div>

      {isStoryStale(pc) ? (
        <div className="creation-warning" role="alert">
          <p>L’histoire de votre personnage ne correspond plus à vos choix.</p>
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
              Laissez ces lignes vides au début de la campagne, car les affaires de votre personnage sont confisquées.
              Remplissez-les lorsqu’il récupère une arme ou une armure.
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
              Votre personnage connaît tous les sorts mineurs et majeurs des écoles où il a au moins +1. Notez ici
              ceux qu’il emploie le plus souvent, ainsi que les sorts que vous avez inventés.
            </p>
            {pc.spells.map((spell, i) => (
              <div key={i} className="creation-row">
                <Input
                  aria-label={`Sort ${i + 1}`}
                  value={spell}
                  maxLength={100}
                  placeholder="Trait de feu, Destruction, mineur"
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
              À la fin de chaque scénario, votre personnage gagne +1 dans une compétence décisive pendant la soirée, ou dans
              son domaine de Savoir. La campagne compte quatre actes, et la fin de chacun rapporte un +1 supplémentaire dans
              une compétence. Le maximum est de 5 pendant l’acte I, 6 pendant l’acte II, 8 pendant l’acte III et 10 pendant
              l’acte IV.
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
              label={pc.savoir.trim() ? `Savoir : ${pc.savoir.trim()}` : 'Savoir'}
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
