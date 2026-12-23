import Link from 'next/link'
import { BookPage } from '@/components/BookPage'
import { Hero } from '@/components/Hero'
import { ACTS, SCENARIOS, scenarioHref } from '@/lib/scenarios'

export const metadata = { title: 'Les scénarios' }

export default function Page() {
  return (
    <BookPage>
      <Hero
        art="act-ii"
        eyebrow="Maître du jeu"
        title="Les scénarios"
        subtitle="Quinze aventures à jouer dans l’ordre, d’un cachot jusqu’à la lune rouge."
      />
      <div className="content mb-12">
        <p>
          Comptez une séance de trois à cinq heures par scénario. Chacun reprend là où le précédent s’est arrêté.
        </p>
        <p>
          Avant de préparer le premier, lisez <Link href="/campagne">la page de la campagne</Link>, qui raconte toute
          l’histoire. Ouvrez ensuite la page de l’acte que vous allez jouer. Vous y trouverez d’où viennent les personnages, où
          ils vont et ce qu’il faut noter en chemin.
        </p>
      </div>
      {ACTS.map((act) => (
        <section key={act.id} className="mb-12">
          <h2 className="book-section-title">
            <Link href={scenarioHref(act.id)} className="hover:text-ui-gold">
              Acte {act.roman}. {act.title}
            </Link>
          </h2>
          <div className="content">
            <p>{act.pitch}</p>
          </div>
          <ul className="entry-list">
            {SCENARIOS.filter((s) => s.act === act.id).map((s) => (
              <li key={s.id}>
                <Link href={scenarioHref(s.id)}>
                  <span className="num">{s.num}</span>
                  <span>
                    <b>{s.title}</b>
                    <small>{s.pitch}</small>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </BookPage>
  )
}
