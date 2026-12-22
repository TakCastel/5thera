/** Encadré de règle ou de conseil. `label` précise la nature : Règle, Conseil, Lore, Invention de campagne… */
export function RuleBox({ title, label = 'Conseil', children }: { title?: string; label?: string; children: React.ReactNode }) {
  return (
    <aside className="rule-box">
      <div className="box-label">{label}</div>
      {title ? <h3>{title}</h3> : null}
      <div className="content">{children}</div>
    </aside>
  )
}
