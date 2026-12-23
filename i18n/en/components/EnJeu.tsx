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
      <h2 className="book-section-title">In play</h2>
      {children ? <div className="content">{children}</div> : null}
      <ul className="tests">
        {tests.map((t) => (
          <li key={t.situation}>
            <div className="test-head">
              <strong>{t.situation}</strong>
              <span>
                {t.competence} <b>DC {t.dd}</b>
              </span>
            </div>
            <p>
              <em>Success.</em> {t.reussite}
            </p>
            <p>
              <em>Failure.</em> {t.echec}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
