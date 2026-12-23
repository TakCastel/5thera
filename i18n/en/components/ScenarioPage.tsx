import Link from 'next/link'
import { Hero } from './Hero'
import { ScenarioPager } from './ScenarioPager'
import { getAct, getScenario, scenarioHref } from '@/lib/scenarios'

export function ScenarioPage({ id, children }: { id: string; children: React.ReactNode }) {
  const s = getScenario(id)
  if (!s) throw new Error(`Unknown scenario: ${id}`)
  const act = getAct(s.act)!
  return (
    <article className="page">
      <Hero
        art={id}
        eyebrow={
          <Link href={scenarioHref(act.id)}>
            Act {act.roman} · Scenario {s.num}
          </Link>
        }
        title={s.title}
        subtitle={s.pitch}
      />
      <p className="gm-note">For the GM only. Allow {s.duree}.</p>
      {children}
      <ScenarioPager id={id} />
    </article>
  )
}
