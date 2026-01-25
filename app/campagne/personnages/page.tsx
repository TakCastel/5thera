import Link from 'next/link'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { getAllNpcs } from '@/lib/npcs'

export default async function Page() {
  const npcs = await getAllNpcs()

  return (
    <BookPage>
      <h1 className="page-title-xl">Non-Player Characters</h1>

      <BookSection title="Introduction">
        <p>
          This section presents important non-player characters who may appear during the campaign. The
          game master can adapt these characters according to the needs of their group.
        </p>
      </BookSection>

      <BookSection title="Potential Allies">
        <p>Characters may encounter various allies during their adventure:</p>
        <ul>
          <li>
            <strong>Imperial Representatives</strong> : Legates, members of the Elder Council, or even the reigning Empress/Emperor
          </li>
          <li>
            <strong>Archmages</strong> : Members of the Mages Guild, the Synod or the Order of Whispers
          </li>
          <li>
            <strong>Mananaut Scholars</strong> : Experts in planar travel and space technologies
          </li>
          <li>
            <strong>Local Lords</strong> : Nobles who can provide resources and support
          </li>
          <li>
            <strong>Heirs of Great Houses</strong> : Representatives from Morrowind interested in Dwemer technologies
          </li>
        </ul>
      </BookSection>

      <BookSection title="Antagonists">
        <p>The main enemies of the campaign include:</p>
        <ul>
          <li>
            <strong>Thalmor Agents</strong> : High Elf spies and saboteurs
          </li>
          <li>
            <strong>Thalmor Archmages</strong> : Powerful mages orchestrating the Aldmeri Dominion&apos;s plans
          </li>
          <li>
            <strong>Mercenaries</strong> : Soldiers in the pay of the Thalmor
          </li>
          <li>
            <strong>Daedric Creatures</strong> : Entities summoned or linked to Numidium
          </li>
        </ul>
      </BookSection>

      <BookSection title="Legendary Characters">
        <p>Depending on the game master&apos;s narrative choices, legendary figures may appear:</p>
        <ul>
          <li>
            <strong>The Nerevarine</strong> : Legendary hero of Morrowind, who may appear with Akulakhan
          </li>
          <li>
            <strong>Divines</strong> : Akatosh, Lorkhan or other deities may subtly manifest
          </li>
          <li>
            <strong>Lunar Ghosts</strong> : Spirits of Khajiit who attempted to colonize the moons
          </li>
        </ul>
      </BookSection>

      <BookSection title="NPC Sheets">
        {npcs.length ? (
          <ul className="bullet-list">
            {npcs.map((npc) => (
              <li key={npc.slug}>
                <Link href={`/campagne/personnages/${npc.slug}`}>{npc.name}</Link>
                {npc.faction ? <span className="text-muted"> — {npc.faction}</span> : null}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-muted-strong">No NPC data found.</p>
        )}
      </BookSection>
    </BookPage>
  )
}

