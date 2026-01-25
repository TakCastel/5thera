import Link from 'next/link'
import { cn } from '@/lib/cn'

const SCENARIO_ORDER = [
  '/campagne/scenarios/act-i/prison-escape',
  '/campagne/scenarios/act-i/the-pursuit',
  '/campagne/scenarios/act-i/the-refuge',
  '/campagne/scenarios/act-ii/city-of-paper-and-quiet-knives',
  '/campagne/scenarios/act-ii/quiet-work-and-sharp-teeth',
  '/campagne/scenarios/act-ii/the-hollow-brass',
  '/campagne/scenarios/act-ii/courtesy-of-steel',
  '/campagne/scenarios/act-iii/the-weight-of-thrones',
  '/campagne/scenarios/act-iii/storm-over-cyrodiil',
  '/campagne/scenarios/act-iii/the-rumor-of-walk-brass',
  '/campagne/scenarios/act-iii/dawn-of-cyrodiil',
  '/campagne/scenarios/act-iii/course-to-the-stars',
  '/campagne/scenarios/act-iv/ash-under-a-blue-world',
  '/campagne/scenarios/act-iv/the-aetherius-pylon',
  '/campagne/scenarios/act-iv/resolution-activation-or-failure'
] as const

export function ScenarioPager({ currentHref, className }: { currentHref: string; className?: string }) {
  const idx = SCENARIO_ORDER.indexOf(currentHref as (typeof SCENARIO_ORDER)[number])
  if (idx === -1) return null

  const prev = idx > 0 ? SCENARIO_ORDER[idx - 1] : null
  const next = idx < SCENARIO_ORDER.length - 1 ? SCENARIO_ORDER[idx + 1] : null

  return (
    <nav className={cn('mt-12 border-t border-ui-gold/10 pt-8', className)} aria-label="Navigation des scénarios">
      <div className="flex items-center gap-4">
        <div className="flex-1">
          {prev ? (
            <Link href={prev} className="ui-button">
              ← Previous scenario
            </Link>
          ) : null}
        </div>
        <div className="flex-1 text-right">
          {next ? (
            <Link href={next} className="ui-button ui-button--primary">
              Next scenario →
            </Link>
          ) : null}
        </div>
      </div>
    </nav>
  )
}

