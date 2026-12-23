import plans from '@/data/plans.json'
import { withBasePath } from '@/lib/asset'

interface PlanData {
  titre: string
  legende: { n: string; nom: string; texte: string; mj: boolean }[]
  signes?: string
}

const ALL = plans as unknown as Record<string, PlanData>

/** Espaces insécables avant la ponctuation double, pour éviter un « : » seul en début de ligne. */
const insecable = (t: string) => t.replace(/ (?=[:;?!»])/g, '\u00a0').replace(/« /g, '«\u00a0')

/** Plan du lieu, version MJ, avec sa légende et un lien vers la version à montrer aux joueurs. */
export function Plan({ id }: { id: string }) {
  const plan = ALL[id]
  if (!plan) return null
  const fichier = `/assets/plans/${id.replace('/', '--')}`
  return (
    <section className="plan">
      <h2 className="book-section-title">Le plan : {plan.titre}</h2>
      <div className="plan-cadre">
        <a href={withBasePath(`${fichier}.svg`)} target="_blank" rel="noreferrer">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={withBasePath(`${fichier}.svg`)} alt={`Plan : ${plan.titre}, avec les lieux numérotés de la légende`} loading="lazy" />
        </a>
      </div>
      <p className="plan-liens">
        <a href={withBasePath(`${fichier}.svg`)} target="_blank" rel="noreferrer">
          Ouvrir en grand
        </a>
        <a href={withBasePath(`${fichier}-joueurs.svg`)} target="_blank" rel="noreferrer">
          Version pour les joueurs, sans les secrets
        </a>
      </p>
      <ol className="plan-legende">
        {plan.legende.map((l) => (
          <li key={l.n}>
            <span className="plan-num">{l.n}</span>
            <span>
              <strong>{l.nom}.</strong> {insecable(l.texte)}
              {l.mj ? <em> Les joueurs ne voient pas cet endroit sur leur plan.</em> : null}
            </span>
          </li>
        ))}
      </ol>
      {plan.signes ? <p className="gm-note">{insecable(plan.signes)}</p> : null}
    </section>
  )
}
