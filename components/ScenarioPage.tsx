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
  // Le plan se place juste après la première section, « L’essentiel ».
  const [intro, ...suite] = Children.toArray(children)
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
      {intro}
      <Plan id={id} />
      <Plan id={`${id}-enigmes`} />
      {suite}
      <ScenarioPager id={id} />
    </article>
  )
}
