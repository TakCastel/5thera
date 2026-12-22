export interface Adversaire {
  nom: string
  nombre?: string
  sante: number
  garde: number
  attaque: number
  degats: string
  note?: string
}

export function Adversaires({ liste, titre = 'Adversaires' }: { liste: readonly Adversaire[]; titre?: string }) {
  return (
    <section className="adversaires">
      <h3 className="scene-title">{titre}</h3>
      <div className="table-wrap">
        <table className="stat-table">
          <thead>
            <tr>
              <th>Adversaire</th>
              <th>Santé</th>
              <th>Garde</th>
              <th>Attaque</th>
              <th>Dégâts</th>
            </tr>
          </thead>
          <tbody>
            {liste.map((a) => (
              <tr key={a.nom}>
                <td>
                  <strong>{a.nom}</strong>
                  {a.nombre ? ` (${a.nombre})` : ''}
                  {a.note ? <small>{a.note}</small> : null}
                </td>
                <td>{a.sante}</td>
                <td>{a.garde}</td>
                <td>{a.attaque}</td>
                <td>{a.degats}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
