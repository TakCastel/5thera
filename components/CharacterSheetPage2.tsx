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
          <h2>{pc.name.trim() || 'Sans nom'}</h2>
          <p>Possessions, sorts et histoire</p>
        </header>

        <section>
          <SheetTitle>Confisqué à votre arrivée en prison</SheetTitle>
          <SheetLine
            label="Arme"
            value={confiscated.weapon.trim() ? `${confiscated.weapon.trim()} (${weapon?.damage})` : ''}
          />
          <SheetLine label="Objet" value={confiscated.item} />
          <SheetLine label="Souvenir" value={confiscated.keepsake} />
        </section>

        <div className="character-sheet-cols-2">
          <section>
            <SheetTitle>Équipement porté</SheetTitle>
            {EQUIPMENT_SLOTS.map((slot) => (
              <SheetLine key={slot.id} label={slot.name} value={pc.equipment[slot.id]} />
            ))}
          </section>
          <section>
            <SheetTitle>Sac</SheetTitle>
            <SheetLine label="Or" value={pc.gold || ''} />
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
          <SheetTitle>Sorts</SheetTitle>
          <div className="character-sheet-cols-2 character-sheet-list">
            {padded(spells, 4).map((spell, i) => (
              <SheetLine key={i} label={spell ?? ''} />
            ))}
          </div>
          <p className="character-sheet-note">
            Mineur : 1 Magie, DD 10, 1d6. Majeur : 3 Magie, DD 15, 2d6 ou 1d6 en zone. Grand, avec une école à 6 : 6
            Magie, DD 18, 4d6. Un sort qui attaque vise la Garde. La Magie est dépensée même en cas d’échec.
          </p>
        </section>

        <section>
          <SheetTitle>Pourquoi vous êtes en prison</SheetTitle>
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
