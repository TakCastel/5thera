/** Texte à lire à voix haute aux joueurs. */
export function ALire({ children, titre = 'À lire aux joueurs' }: { children: React.ReactNode; titre?: string }) {
  return (
    <aside className="a-lire">
      <div className="box-label">{titre}</div>
      {children}
    </aside>
  )
}
