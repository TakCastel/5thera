export interface TestDeJeu {
  situation: string
  competence: string
  dd: number | string
  reussite: string
  echec: string
}

/** Les tests chiffrés d'un scénario, avec ce qui se passe quand on rate. */
export function EnJeu({ tests, children }: { tests: readonly TestDeJeu[]; children?: React.ReactNode }) {
  return (
    <section className="en-jeu">
      <h2 className="book-section-title">En jeu</h2>
      {children ? <div className="content">{children}</div> : null}
      <ul className="tests">
        {tests.map((t) => (
          <li key={t.situation}>
            <div className="test-head">
              <strong>{t.situation}</strong>
              <span>
                {t.competence} <b>DD {t.dd}</b>
              </span>
            </div>
            <p>
              <em>Réussite.</em> {t.reussite}
            </p>
            <p>
              <em>Échec.</em> {t.echec}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
