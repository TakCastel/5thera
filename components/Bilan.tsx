interface Ligne {
  /** Ce que le groupe a fait, en une phrase complète. */
  fait: string
  /** Ce que cela change, avec la raison. */
  change: string
  /** Quand cela servira : « Scénario 3 », « Acte II ». */
  quand?: string
}

/** Récapitulatif de fin de séance : une décision, sa conséquence, le moment où elle revient. */
export function Bilan({ lignes, titre = 'Les choix de la séance et leurs conséquences' }: { lignes: Ligne[]; titre?: string }) {
  return (
    <section className="bilan">
      <h3 className="bilan-titre">{titre}</h3>
      <dl>
        {lignes.map((l) => (
          <div key={l.fait} className="bilan-ligne">
            <dt>{l.fait}</dt>
            <dd>
              {l.change}
              {l.quand && <span className="bilan-quand">{l.quand}</span>}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
