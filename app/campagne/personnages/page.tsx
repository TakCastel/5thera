import Link from 'next/link'
import { BookPage } from '@/components/BookPage'
import { Hero } from '@/components/Hero'
import { getAllNpcs } from '@/lib/npcs'
import { ACTS } from '@/lib/scenarios'

export const metadata = { title: 'Les personnages non joueurs' }

export default async function Page() {
  const npcs = await getAllNpcs()

  return (
    <BookPage>
      <Hero
        art="personnages"
        eyebrow="Maître du jeu"
        title="Les personnages non joueurs"
        subtitle="Alliés, adversaires et témoins de la campagne, présentés dans l’ordre des actes où les personnages les rencontrent."
      />
      <div className="content">
        <p>
          Ce chapitre décrit les personnages non joueurs, ou PNJ, que le maître du jeu interprète pendant la campagne. Chaque entrée présente la place du personnage dans l’histoire, son apparence, la façon de l’interpréter, ses objectifs, ses secrets et ses relations avec les autres PNJ. Ces informations sont réservées au maître du jeu.
        </p>
        <p>
          Les PNJ sont classés selon l’acte où ils apparaissent pour la première fois. Beaucoup reviennent dans les scénarios suivants, et leur attitude dépend alors de la manière dont les personnages les ont traités. Avant chaque partie, consultez les entrées de ceux qui figurent dans le scénario.
        </p>
      </div>
      {ACTS.map((act) => (
        <section key={act.id} className="mb-10">
          <h2 className="book-section-title">Acte {act.roman}</h2>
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
