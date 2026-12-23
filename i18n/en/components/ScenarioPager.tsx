import Link from 'next/link'
import { SCENARIOS, scenarioHref } from '@/lib/scenarios'

export function ScenarioPager({ id }: { id: string }) {
  const i = SCENARIOS.findIndex((s) => s.id === id)
  if (i === -1) return null
  const prev = SCENARIOS[i - 1]
  const next = SCENARIOS[i + 1]
  return (
    <nav className="pager" aria-label="Previous and next scenario">
      {prev ? (
        <Link href={scenarioHref(prev.id)}>
          <small>Previous scenario</small>
          {prev.title}
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link href={scenarioHref(next.id)} className="pager-next">
          <small>Next scenario</small>
          {next.title}
        </Link>
      ) : null}
    </nav>
  )
}
