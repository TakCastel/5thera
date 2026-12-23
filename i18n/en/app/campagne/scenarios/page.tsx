import Link from 'next/link'
import { BookPage } from '@/components/BookPage'
import { Hero } from '@/components/Hero'
import { ACTS, SCENARIOS, scenarioHref } from '@/lib/scenarios'

export const metadata = { title: 'The scenarios' }

export default function Page() {
  return (
    <BookPage>
      <Hero
        art="act-ii"
        eyebrow="Game master"
        title="The scenarios"
        subtitle="The road your players will travel, from their cell in Fort Breakstone to the great red moon."
      />
      <div className="content mb-12">
        <p>
          You have fifteen evenings ahead of you, and each one picks up where the last left off. That matters, because people remember your players. A smuggler they left behind on the first night can still be angry with them two scenarios later, and the promises they make in the capital will be called in right up to the end.
        </p>
        <p>
          The scenarios are grouped into four acts. Click an act’s title to find out what happens in it, what the players don’t know yet, and what you will need to write down for later.
        </p>
        <p>
          If you are new to the campaign, start with <Link href="/campagne">the whole story from beginning to end</Link>, then read the Act I page and the first scenario. Skim the second one too before you play, since a group in a hurry can reach it on the first evening. The others can wait until your players get close to them.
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
