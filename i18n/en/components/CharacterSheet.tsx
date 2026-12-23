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
        <span>of {max}</span>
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
          <h2>{pc.name.trim() || 'Unnamed'}</h2>
          <p>
            {getDisplayRaceName(pc.raceId, pc.subRaceId, pc.pronoun)}
            {className ? <>. {className}.</> : '.'}
          </p>
        </header>

        <section className="character-sheet-vitals">
          <Gauge label="Health" current={pc.health} max={getMaxHealth(pc)} />
          <Gauge label="Magicka" current={pc.magic} max={getMaxMagic(pc)} />
          <div className="character-sheet-gauge">
            <span>Wounds</span>
            <div className="character-sheet-wounds">
              {[1, 2, 3].map((n) => (
                <i key={n}>{pc.wounds >= n ? '×' : ''}</i>
              ))}
            </div>
          </div>
          <p>Each Wound takes 1 off all your rolls. The third one kills you.</p>
        </section>

        <section>
          <SheetTitle>Skills</SheetTitle>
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
                          {level === 'none' ? null : <small>{level === 'major' ? 'major' : 'minor'}</small>}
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
            <SheetLine label="Lore" value={pc.savoir.trim() ? `${pc.savoir.trim()} +${4 + pc.savoirProgress}` : ''} />
            <SheetLine label="Composure" value={`+${getComposure(pc)}`} />
          </div>
          <p className="character-sheet-note">
            Did a skill help you at an important moment? Check its box. At the end of the scenario, one of the checked
            skills gains +1.
          </p>
        </section>

        <div className="character-sheet-cols-2">
          <section>
            <SheetTitle>Trait: {trait?.name}</SheetTitle>
            <p>{trait?.rule}</p>
          </section>
          <section>
            <SheetTitle>The roll</SheetTitle>
            <p>
              Roll 1d20, add your skill, and try to reach the DC. A 1 always fails, a 20 always succeeds. If you miss
              by 1 to 4 points, you still succeed, with a complication on top.
            </p>
          </section>
        </div>

        <section>
          <SheetTitle>In a fight</SheetTitle>
          <div className="character-sheet-cols-2">
            <p>
              <b>Attack.</b> Melee {value('melee-combat')}, Archery {value('ranged-combat')}, or Destruction{' '}
              {value('destruction')}, against the enemy’s Guard.
            </p>
            <p>
              <b>Defend.</b> Defense {value('defense')}, or Athletics {value('athletics')} without heavy armor,
              against the enemy’s Attack.
            </p>
            <p>
              <b>Damage.</b> By weapon: {WEAPON_TYPES.map((w) => `${w.name.toLowerCase()} ${w.damage}`).join(', ')}.
            </p>
            <p>
              <b>Protection.</b> Light armor -1 damage, heavy -2. Shield +1 to Defense.
            </p>
          </div>
        </section>

        <section>
          <SheetTitle>What’s on your mind</SheetTitle>
          <SheetLine label="Goal" value={pc.goal} />
          <SheetLine label="Fear" value={pc.fear} />
          <SheetLine label="Bond with another character" value={pc.bond} />
        </section>
      </div>
    </article>
  )
}
