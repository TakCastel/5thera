import { Children } from 'react'
import Link from 'next/link'
import { Hero } from './Hero'
import { Plan } from './Plan'
import { ScenarioPager } from './ScenarioPager'
import { getAct, getScenario, scenarioHref } from '@/lib/scenarios'

export function ScenarioPage({ id, children }: { id: string; children: React.ReactNode }) {
  const s = getScenario(id)
  if (!s) throw new Error(`Scénario inconnu : ${id}`)
  const act = getAct(s.act)!
  // Le plan se place après les deux premières sections, quand le lecteur sait qui est qui.
  const sections = Children.toArray(children)
  return (
    <article className="page">
      <Hero
        art={id}
        eyebrow={
          <Link href={scenarioHref(act.id)}>
            Acte {act.roman} · Scénario {s.num}
          </Link>
        }
        title={s.title}
        subtitle={s.pitch}
      />
      <p className="gm-note">Réservé au maître du jeu. Durée conseillée : {s.duree}.</p>
      {sections.slice(0, 2)}
      <Plan id={id} />
      <Plan id={`${id}-enigmes`} />
      {sections.slice(2)}
      <ScenarioPager id={id} />
    </article>
  )
}
