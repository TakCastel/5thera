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

/** Espaces insécables avant la ponctuation double, pour éviter un « : » seul en début de ligne. */
const insecable = (t: string) => t.replace(/ (?=[:;?!»])/g, '\u00a0').replace(/« /g, '«\u00a0')

/** Le plan d'une scène, à poser dans le texte juste là où la scène se joue. */
export function Plan({ id, cle }: { id: string; cle: string }) {
  const plan = ALL[id]?.[cle]
  if (!plan) throw new Error(`Plan introuvable : ${id} / ${cle}`)
  const url = withBasePath(`/assets/plans/${id.replace('/', '--')}-${cle}.svg`)
  return (
    <figure className="plan">
      <a href={url} target="_blank" rel="noreferrer">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={url} alt={`Plan : ${plan.titre}. ${plan.phrase}`} width={plan.l} height={plan.h} loading="lazy" />
      </a>
      <figcaption>
        <strong>{insecable(plan.titre)}.</strong> {insecable(plan.phrase)}{' '}
        {plan.joueurs === 'autre' ? (
          <a href={url.replace(/\.svg$/, '-joueurs.svg')} target="_blank" rel="noreferrer">
            Version à montrer aux joueurs
          </a>
        ) : null}
        {plan.joueurs === 'meme' ? <em>Vous pouvez le montrer aux joueurs.</em> : null}
        {plan.joueurs === 'aucun' ? <em>Ne le montrez pas aux joueurs.</em> : null}
      </figcaption>
    </figure>
  )
}
