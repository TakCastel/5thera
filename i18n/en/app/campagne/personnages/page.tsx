import Link from 'next/link'
import { BookPage } from '@/components/BookPage'
import { Hero } from '@/components/Hero'
import { getAllNpcs } from '@/lib/npcs'
import { ACTS } from '@/lib/scenarios'

export const metadata = { title: 'Non-player characters' }

export default async function Page() {
  const npcs = await getAllNpcs()

  return (
    <BookPage>
      <Hero
        art="personnages"
        eyebrow="Game master"
        title="The people you are going to play"
        subtitle="There is a smuggler who never says “I,” and a blacksmith who hides spears under his coal. They all have a life and troubles of their own before they meet your players."
      />
      <div className="content">
        <p>
          In a roleplaying game, each player runs a single character, and you run everyone else. These people are called
          non-player characters, or NPCs. Each of them has a sheet here. It tells you what that person wants, what they
          are hiding, and how to give them your voice. There are secrets everywhere, so keep this page to yourself.
        </p>
        <p>
          Before a session, read only the sheets of the people the party is going to meet, and pick one thing to play for
          each of them, such as a way of speaking or a gesture. They are listed under the act in which your players meet
          them. Many of them come back later, and they remember how they were treated.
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
