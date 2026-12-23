import plans from '@/data/plans.json'
import { withBasePath } from '@/lib/asset'

interface PlanData {
  titre: string
  phrase: string
  l: number
  h: number
  /** « autre » : une version sans les secrets existe ; « meme » : ce plan se montre tel quel ; « aucun » : réservé au MJ. */
  joueurs: string
}

const ALL = plans as unknown as Record<string, Record<string, PlanData>>

/** Le plan d'une scène, à poser dans le texte juste là où la scène se joue. */
export function Plan({ id, cle }: { id: string; cle: string }) {
  const plan = ALL[id]?.[cle]
  if (!plan) throw new Error(`Map not found: ${id} / ${cle}`)
  const url = withBasePath(`/assets/plans/${id.replace('/', '--')}-${cle}.svg`)
  return (
    <figure className="plan">
      <a href={url} target="_blank" rel="noreferrer">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={url} alt={`Map: ${plan.titre}. ${plan.phrase}`} width={plan.l} height={plan.h} loading="lazy" />
      </a>
      <figcaption>
        <strong>{plan.titre}.</strong> {plan.phrase}{' '}
        {plan.joueurs === 'autre' ? (
          <a href={url.replace(/\.svg$/, '-joueurs.svg')} target="_blank" rel="noreferrer">
            Version to show your players
          </a>
        ) : null}
        {plan.joueurs === 'meme' ? <em>You can show this map to your players.</em> : null}
        {plan.joueurs === 'aucun' ? <em>Don’t show this map to your players.</em> : null}
      </figcaption>
    </figure>
  )
}
