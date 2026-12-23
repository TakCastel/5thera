import { Copier } from '@/components/Copier'
import type { Bloc } from '@/lib/film'

const paraphrase = 'text-ui-muted'

export function Element({ b }: { b: Bloc }) {
  if (b.type === 'plan')
    return (
      <div className="my-6 border-l border-ui-gold/30 pl-4">
        <p className="!mb-1 text-sm text-ui-gold">Shot {b.num}. {b.cadre}</p>
        <p className="!mb-0">{b.texte}</p>
        {b.instruction ? (
          <details className="mt-1">
            <summary className="min-h-11 cursor-pointer py-2.5 text-sm text-ui-muted">Video AI prompt</summary>
            <p className="!mb-1 text-sm">{b.instruction}</p>
            {b.dit?.length ? <p className="!mb-1 text-sm" lang="en">Spoken dialogue: {b.dit.join(' ')}</p> : null}
            <Copier nom="Copy" texte={b.dit?.length ? `${b.instruction}\nSpoken dialogue: ${b.dit.join(' ')}` : b.instruction} />
          </details>
        ) : null}
      </div>
    )
  if (b.type === 'replique')
    return (
      <div className="mx-auto my-5 max-w-md">
        <p className="!mb-0 text-center font-semibold tracking-wide">
          {b.nom}
          {b.jeu ? <span className={`font-normal italic ${paraphrase}`}> ({b.jeu})</span> : null}
        </p>
        <p className="!mb-0 whitespace-pre-line text-center">{b.texte}</p>
      </div>
    )
  if (b.type === 'transition') return <p className="my-6 text-right text-sm tracking-wide text-ui-gold">{b.texte}</p>
  return <p>{b.texte}</p>
}
