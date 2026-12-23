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
        title="Les gens que vous allez jouer"
        subtitle="Il y a une contrebandière qui ne dit jamais « je », et un forgeron qui cache des lances sous son charbon. Ils ont tous une vie et des ennuis avant de rencontrer vos joueurs."
      />
      <div className="content">
        <p>
          Dans un jeu de rôle, chaque joueur tient un seul personnage, et vous tenez tous les autres. On les appelle les
          personnages non joueurs, ou PNJ. Chacun a sa fiche ici. Elle vous dit ce que cette personne veut, ce qu’elle
          cache, et comment lui prêter votre voix. Comme il y a des secrets partout, gardez cette page pour vous.
        </p>
        <p>
          Avant une séance, lisez seulement les fiches des gens que le groupe va croiser, et choisissez pour chacun une
          chose à jouer, par exemple une façon de parler ou un geste. Ils sont rangés dans l’acte où les joueurs les
          rencontrent. Beaucoup reviennent plus tard, et ils se souviennent de la façon dont on les a traités.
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
