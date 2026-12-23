import Link from 'next/link'
import { BookPage } from '@/components/BookPage'
import { Hero } from '@/components/Hero'
import { ACTS, SCENARIOS, scenarioHref } from '@/lib/scenarios'

export const metadata = { title: 'The Scenarios' }

export default function Page() {
  return (
    <BookPage>
      <Hero
        art="act-ii"
        eyebrow="Game Master"
        title="The Scenarios"
        subtitle="Fifteen scenarios in four acts, from the escape from Fort Breakstone to the journey to Masser."
      />
      <div className="content mb-12">
        <p>
          The campaign consists of fifteen scenarios divided into four acts. Each one takes about one session to play and begins where the previous one ends. The party’s decisions have lasting consequences. A smuggler abandoned in scenario 1 may still hold it against the characters in scenario 3, and promises made in the capital follow them to the end of the campaign.
        </p>
        <p>
          Each act has its own introduction, which you can open by selecting the act’s title. It covers the background, the course of events, any special rules, and the information to write down for later.
        </p>
        <p>
          If you are new to the campaign, start with <Link href="/campagne">the campaign overview</Link>, then read the introduction to Act I and the first scenario. Skim the second scenario as well, since a fast-moving party can reach it during the first session. You can read the others as the characters approach them.
        </p>
      </div>
      {ACTS.map((act) => (
        <section key={act.id} className="mb-12">
          <h2 className="book-section-title">
            <Link href={scenarioHref(act.id)} className="hover:text-ui-gold">
              Act {act.roman}. {act.title}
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
