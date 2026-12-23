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
        subtitle="Quinze soirées pour aller d’une cellule humide jusqu’à la lune rouge."
      />
      <div className="content mb-12">
        <p>
          Un scénario, c’est un morceau de l’histoire, prévu pour une soirée de jeu. Il y en a quinze, et chacun reprend là où le précédent s’est arrêté. Comptez trois à cinq heures à chaque fois.
        </p>
        <p>
          Les scénarios sont rangés en quatre actes, comme les saisons d’une série. Chaque acte a sa page. Elle vous raconte ce qui va s’y passer, ce que les joueurs ne savent pas encore et ce qu’il faut noter pour plus tard.
        </p>
        <p>
          Si vous débutez, commencez par <Link href="/campagne">la page de la campagne</Link>, qui raconte toute l’histoire du début à la fin. Lisez ensuite la page de l’acte I, puis le premier scénario. Vous lirez les autres au fur et à mesure.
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
