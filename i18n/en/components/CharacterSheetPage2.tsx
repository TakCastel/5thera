import { SheetLine, SheetTitle } from '@/components/CharacterSheet'
import { EQUIPMENT_SLOTS, WEAPON_TYPES, type PlayerCharacter } from '@/lib/character-creation'

/** Complète une liste avec des lignes vides, à remplir au crayon. */
const padded = <T,>(items: T[], length: number): (T | null)[] => [
  ...items,
  ...Array<null>(Math.max(0, length - items.length)).fill(null),
]

/** Page 2 : possessions, sorts et histoire. */
export function CharacterSheetPage2({ character: pc }: { character: PlayerCharacter }) {
  const { confiscated } = pc
  const weapon = WEAPON_TYPES.find((w) => w.id === confiscated.weaponType)
  const spells = pc.spells.filter((s) => s.trim())
  const inventory = pc.inventory.filter((i) => i.name.trim())

  return (
    <article className="character-sheet">
      <div className="character-sheet-page">
        <header className="character-sheet-header">
          <h2>{pc.name.trim() || 'Unnamed'}</h2>
          <p>Belongings, spells, and story</p>
        </header>

        <section>
          <SheetTitle>What the prison took from you</SheetTitle>
          <SheetLine
            label="Weapon"
            value={confiscated.weapon.trim() ? `${confiscated.weapon.trim()} (${weapon?.damage})` : ''}
          />
          <SheetLine label="Item" value={confiscated.item} />
          <SheetLine label="Keepsake" value={confiscated.keepsake} />
        </section>

        <div className="character-sheet-cols-2">
          <section>
            <SheetTitle>Equipment worn</SheetTitle>
            {EQUIPMENT_SLOTS.map((slot) => (
              <SheetLine key={slot.id} label={slot.name} value={pc.equipment[slot.id]} />
            ))}
          </section>
          <section>
            <SheetTitle>Bag</SheetTitle>
            <SheetLine label="Gold" value={pc.gold || ''} />
            {padded(inventory, 7).map((item, i) => (
              <SheetLine
                key={i}
                label={item?.name ?? ''}
                value={item && item.quantity !== 1 ? `× ${item.quantity}` : ''}
              />
            ))}
          </section>
        </div>

        <section>
          <SheetTitle>Spells</SheetTitle>
          <div className="character-sheet-cols-2 character-sheet-list">
            {padded(spells, 4).map((spell, i) => (
              <SheetLine key={i} label={spell ?? ''} />
            ))}
          </div>
          <p className="character-sheet-note">
            Minor: 1 Magicka, DC 10, 1d6. Major: 3 Magicka, DC 15, 2d6 or 1d6 to an area. Grand, with a school at 6: 6
            Magicka, DC 18, 4d6. To attack with a spell, roll against Guard. A spell costs its Magicka even when it
            fails.
          </p>
        </section>

        <section>
          <SheetTitle>Why you are in prison</SheetTitle>
          <p className="whitespace-pre-line">{pc.background.trim()}</p>
        </section>

        <section className="character-sheet-notes">
          <SheetTitle>Notes</SheetTitle>
          <p className="whitespace-pre-line">{pc.notes.trim()}</p>
        </section>
      </div>
    </article>
  )
}
