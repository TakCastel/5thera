interface Option {
  /** L'action, à l'infinitif : « Forcer la grille ». */
  quoi: string
  /** Le jet, s'il y en a un : « Athlétisme DD 10 ». */
  test?: string
  /** Ce que cela coûte : « 1 cran ». */
  prix?: string
  /** Ce qui se passe, ou ce qui se passe si le jet réussit. */
  suite: React.ReactNode
  /** Ce qui se passe si le jet est vraiment raté. */
  rate?: React.ReactNode
}

/** Les actions possibles dans une scène, avec leur jet et leur résultat au même endroit. */
export function Choix({ titre = 'Ce que les joueurs peuvent faire', options }: { titre?: string; options: Option[] }) {
  return (
    <section className="choix">
      <h4 className="choix-titre">{titre}</h4>
      <ul>
        {options.map((o) => (
          <li key={o.quoi}>
            <p className="choix-quoi">{o.quoi}</p>
            {o.test || o.prix ? (
              <p className="choix-jet">
                {o.test ? <span>{o.test}</span> : null}
                {o.prix ? <span>{o.prix}</span> : null}
              </p>
            ) : null}
            <p>{o.suite}</p>
            {o.rate ? (
              <p>
                <b>Raté : </b>
                {o.rate}
              </p>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  )
}
