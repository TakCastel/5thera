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
        subtitle="Quinze scénarios en quatre actes, de l’évasion de Fort Brisegrès au voyage sur Masser."
      />
      <div className="content mb-12">
        <p>
          La campagne compte quinze scénarios, répartis en quatre actes. Chacun occupe environ une séance et commence là où le précédent s’achève. Les décisions du groupe laissent des traces : une contrebandière abandonnée au premier scénario peut lui en vouloir encore au troisième, et les puissants de la capitale lui rappelleront ses promesses jusqu’à la fin.
        </p>
        <p>
          Chaque acte possède sa propre page d’introduction, accessible par son titre. Elle en présente le contexte, le déroulement, les règles spéciales et les informations à noter pour la suite.
        </p>
        <p>
          Si vous découvrez la campagne, lisez d’abord <Link href="/campagne">sa présentation générale</Link>, puis l’introduction de l’acte I et le premier scénario. Parcourez aussi le deuxième, qu’un groupe rapide peut atteindre dès la première séance. Vous pourrez lire les autres au fur et à mesure.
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
