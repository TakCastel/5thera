import plans from '@/data/plans.json'
import { withBasePath } from '@/lib/asset'

interface PlanData {
  titre: string
  legende: { n: string; nom: string; texte: string; mj: boolean }[]
  signes?: string
  schema?: string
  vues?: { titre: string; phrase: string; nums: string[]; mj: boolean }[]
}

const ALL = plans as unknown as Record<string, PlanData>

/** Espaces insécables avant la ponctuation double, pour éviter un « : » seul en début de ligne. */
const insecable = (t: string) => t.replace(/ (?=[:;?!»])/g, '\u00a0').replace(/« /g, '«\u00a0')

/** Plan du lieu : un schéma de circulation, puis une vue par étage ou par zone, chacune avec sa légende. */
export function Plan({ id }: { id: string }) {
  const plan = ALL[id]
  if (!plan) return null
  const url = (suite = '') => withBasePath(`/assets/plans/${id.replace('/', '--')}${suite}.svg`)
  const joueurs = (href: string) => (
    <a href={href} target="_blank" rel="noreferrer">
      À montrer aux joueurs
    </a>
  )
  const legende = (nums?: string[]) => (
    <ol className="plan-legende">
      {plan.legende
        .filter((l) => !nums || nums.includes(l.n))
        .map((l) => (
          <li key={l.n}>
            <span className="plan-num">{l.n}</span>
            <span>
              <strong>{l.nom}.</strong> {insecable(l.texte)}
              {l.mj ? <em> Les joueurs ne le voient pas sur leur plan.</em> : null}
            </span>
          </li>
        ))}
    </ol>
  )
  return (
    <section className="plan">
      <h2 className="book-section-title">Le plan : {plan.titre}</h2>
      {plan.schema ? (
        <div className="plan-vue">
          <h3>Comment on circule</h3>
          <p>{insecable(plan.schema)}</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={url('-schema')} alt={`Schéma des passages : ${plan.schema}`} loading="lazy" />
        </div>
      ) : null}
      {(plan.vues ?? []).map((v, i) => (
        <div className="plan-vue" key={v.titre}>
          <h3>{v.titre}</h3>
          <p>{insecable(v.phrase)}</p>
          <a href={url(`-v${i + 1}`)} target="_blank" rel="noreferrer">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={url(`-v${i + 1}`)} alt={`Plan : ${plan.titre}, ${v.titre}`} loading="lazy" />
          </a>
          {v.mj ? null : <p className="plan-liens">{joueurs(url(`-v${i + 1}-joueurs`))}</p>}
          {legende(v.nums)}
        </div>
      ))}
      {plan.vues ? null : (
        <>
          <div className="plan-cadre">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={url()} alt={`Plan : ${plan.titre}`} loading="lazy" />
          </div>
          {legende()}
        </>
      )}
      {plan.signes ? <p className="gm-note">{insecable(plan.signes)}</p> : null}
      <p className="plan-liens">
        <a href={url()} target="_blank" rel="noreferrer">
          Le plan entier, à imprimer
        </a>
        <a href={url('-joueurs')} target="_blank" rel="noreferrer">
          Le plan entier pour les joueurs
        </a>
      </p>
    </section>
  )
}
