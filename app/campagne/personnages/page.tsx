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
        title="Les PNJ"
        subtitle="Une contrebandière qui ne dit jamais « je », un mercenaire trop poli, un forgeron qui cache des lances sous son charbon. Voici tous les gens que vous allez jouer."
      />
      <div className="content">
        <p>
          Voici tous les gens que vous allez jouer pendant la campagne. On les appelle les personnages non joueurs, ou PNJ.
          Leurs fiches contiennent des secrets, alors gardez-les pour vous.
        </p>
        <p>
          Chacun est rangé dans l’acte où les joueurs le rencontrent. Beaucoup reviennent plus tard, et ils se souviennent de
          la façon dont le groupe les a traités.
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
                    <small>{[n.race, n.faction, n.roles?.[0]].filter(Boolean).join(', ')}</small>
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </BookPage>
  )
}
