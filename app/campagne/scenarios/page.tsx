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
        subtitle="Le chemin de vos joueurs, de leur cellule de Fort Brisegrès jusqu’à la grande lune rouge."
      />
      <div className="content mb-12">
        <p>
          Vous avez quinze soirées devant vous, et chacune reprend là où la précédente s’est arrêtée. C’est important, parce que les gens se souviennent de vos joueurs. Une contrebandière laissée derrière eux la première nuit peut encore leur en vouloir deux scénarios plus loin, et ce qu’ils promettent à la capitale leur sera réclamé jusqu’à la fin.
        </p>
        <p>
          Les scénarios sont rangés en quatre actes. Cliquez sur le titre d’un acte pour savoir ce qui s’y passe, ce que les joueurs ignorent encore et ce que vous devrez noter pour plus tard.
        </p>
        <p>
          Si vous découvrez la campagne, lisez d’abord <Link href="/campagne">toute l’histoire du début à la fin</Link>, puis la page de l’acte I et le premier scénario. Lisez aussi le deuxième en vitesse avant de jouer, car un groupe pressé peut y arriver dès le premier soir. Vous ouvrirez les autres quand vos joueurs s’en approcheront.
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
