import Link from 'next/link'
import { BookPage } from '@/components/BookPage'
import { Hero } from '@/components/Hero'
import { getAllNpcs } from '@/lib/npcs'
import { ACTS } from '@/lib/scenarios'

export const metadata = { title: 'Non-Player Characters' }

export default async function Page() {
  const npcs = await getAllNpcs()

  return (
    <BookPage>
      <Hero
        art="personnages"
        eyebrow="Game master"
        title="Non-Player Characters"
        subtitle="The allies, adversaries, and witnesses of the campaign, listed by the act in which the characters meet them."
      />
      <div className="content">
        <p>
          This chapter presents the nonplayer characters, or NPCs, whom the game master portrays during the campaign. For each of them, you will find their place in the story, their appearance, how to play them, their goals, their secrets, and their relationships with the others. This information is for the game master only.
        </p>
        <p>
          The NPCs are listed by the act in which they first appear. Many return later, and their attitude then depends on how the characters have treated them. Before each game, reread the entries for those who appear in the scenario.
        </p>
      </div>
      {ACTS.map((act) => (
        <section key={act.id} className="mb-10">
          <h2 className="book-section-title">Act {act.roman}</h2>
          <ul className="entry-list">
            {npcs
              .filter((n) => n.firstAppearance?.act === act.roman)
              .map((n) => (
                <li key={n.slug}>
                  <Link href={`/campagne/personnages/${n.slug}`} className="!block">
                    <b>{n.name}</b>
                    <small>{[n.race, n.faction, n.roles?.[0]?.replace(/^./, (c) => c.toLowerCase())].filter(Boolean).join(', ')}</small>
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </BookPage>
  )
}
