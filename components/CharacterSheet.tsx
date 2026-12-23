import {
  SKILLS,
  SKILL_CATEGORIES,
  WEAPON_TYPES,
  getCharacterClassName,
  getComposure,
  getDisplayRaceName,
  getMaxHealth,
  getMaxMagic,
  getRaceById,
  getSkillLevel,
  getSkillValue,
  type PlayerCharacter,
} from '@/lib/character-creation'

export function SheetTitle({ children }: { children: React.ReactNode }) {
  return <h3 className="character-sheet-title">{children}</h3>
}

/** Une ligne remplie, ou un trait à compléter au crayon. */
export function SheetLine({ label, value }: { label: string; value?: string | number }) {
  return (
    <div className="character-sheet-line">
      <span>{label}</span>
      <b>{value}</b>
    </div>
  )
}

function Gauge({ label, current, max }: { label: string; current: number | null; max: number }) {
  return (
    <div className="character-sheet-gauge">
      <span>{label}</span>
      <div>
        <b>{current === null ? '' : Math.min(current, max)}</b>
        <span>sur {max}</span>
      </div>
    </div>
  )
}

/** Page 1 : tout ce qui sert pendant une scène. */
export function CharacterSheet({ character: pc }: { character: PlayerCharacter }) {
  const trait = getRaceById(pc.raceId)?.trait
  const className = getCharacterClassName(pc)
  const value = (id: Parameters<typeof getSkillValue>[1]) => `+${getSkillValue(pc, id)}`

  return (
    <article className="character-sheet">
      <div className="character-sheet-page">
        <header className="character-sheet-header">
          <h2>{pc.name.trim() || 'Sans nom'}</h2>
          <p>
            {getDisplayRaceName(pc.raceId, pc.subRaceId, pc.pronoun)}
            {className ? <>. {className}.</> : '.'}
          </p>
        </header>

        <section className="character-sheet-vitals">
          <Gauge label="Santé" current={pc.health} max={getMaxHealth(pc)} />
          <Gauge label="Magie" current={pc.magic} max={getMaxMagic(pc)} />
          <div className="character-sheet-gauge">
            <span>Blessures</span>
            <div className="character-sheet-wounds">
              {[1, 2, 3].map((n) => (
                <i key={n}>{pc.wounds >= n ? '×' : ''}</i>
              ))}
            </div>
          </div>
          <p>Chaque Blessure enlève 1 à tous vos jets. À la troisième, vous mourez.</p>
        </section>

        <section>
          <SheetTitle>Compétences</SheetTitle>
          <div className="character-sheet-cols-3">
            {SKILL_CATEGORIES.map((cat) => (
              <div key={cat.id}>
                <h4>{cat.name}</h4>
                <ul className="character-sheet-skills">
                  {SKILLS.filter((s) => s.category === cat.id).map((s) => {
                    const level = getSkillLevel(pc, s.id)
                    return (
                      <li key={s.id} className={level === 'none' ? undefined : 'is-trained'}>
                        <i />
                        <span>
                          {s.name}
                          {level === 'none' ? null : <small>{level === 'major' ? 'majeure' : 'mineure'}</small>}
                        </span>
                        <b>{value(s.id)}</b>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </div>
          <div className="character-sheet-cols-2">
            <SheetLine label="Savoir" value={pc.savoir.trim() ? `${pc.savoir.trim()} +${4 + pc.savoirProgress}` : ''} />
            <SheetLine label="Sang-froid" value={`+${getComposure(pc)}`} />
          </div>
          <p className="character-sheet-note">
            Une compétence vous a servi dans un moment important ? Cochez sa case. À la fin du scénario, une des
            compétences cochées gagne +1.
          </p>
        </section>

        <div className="character-sheet-cols-2">
          <section>
            <SheetTitle>Trait : {trait?.name}</SheetTitle>
            <p>{trait?.rule}</p>
          </section>
          <section>
            <SheetTitle>Le jet</SheetTitle>
            <p>
              Lancez 1d20, ajoutez votre compétence et visez le DD. Un 1 rate toujours, un 20 réussit toujours. S’il vous
              manque de 1 à 4 points, vous réussissez quand même, avec un ennui en plus.
            </p>
          </section>
        </div>

        <section>
          <SheetTitle>Au combat</SheetTitle>
          <div className="character-sheet-cols-2">
            <p>
              <b>Attaquer.</b> Contact {value('melee-combat')}, Archerie {value('ranged-combat')} ou Destruction{' '}
              {value('destruction')}, contre la Garde de l’ennemi.
            </p>
            <p>
              <b>Se défendre.</b> Défense {value('defense')}, ou Athlétisme {value('athletics')} sans armure lourde, contre
              l’Attaque de l’ennemi.
            </p>
            <p>
              <b>Dégâts.</b> Arme {WEAPON_TYPES.map((w) => `${w.name.toLowerCase()} ${w.damage}`).join(', ')}.
            </p>
            <p>
              <b>Protection.</b> Armure légère -1 dégât, lourde -2. Bouclier +1 en Défense.
            </p>
          </div>
        </section>

        <section>
          <SheetTitle>Ce que vous avez en tête</SheetTitle>
          <SheetLine label="But" value={pc.goal} />
          <SheetLine label="Peur" value={pc.fear} />
          <SheetLine label="Lien avec un autre personnage" value={pc.bond} />
        </section>
      </div>
    </article>
  )
}
