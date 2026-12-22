import Link from 'next/link'
import { SCENARIOS, scenarioHref } from '@/lib/scenarios'

export function ScenarioPager({ id }: { id: string }) {
  const i = SCENARIOS.findIndex((s) => s.id === id)
  if (i === -1) return null
  const prev = SCENARIOS[i - 1]
  const next = SCENARIOS[i + 1]
  return (
    <nav className="pager" aria-label="Scénario précédent et suivant">
      {prev ? (
        <Link href={scenarioHref(prev.id)}>
          <small>Scénario précédent</small>
          {prev.title}
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link href={scenarioHref(next.id)} className="pager-next">
          <small>Scénario suivant</small>
          {next.title}
        </Link>
      ) : null}
    </nav>
  )
}
