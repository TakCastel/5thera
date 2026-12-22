/** Texte à lire à voix haute aux joueurs. */
export function ALire({ children }: { children: React.ReactNode }) {
  return (
    <aside className="a-lire">
      <div className="box-label">À lire aux joueurs</div>
      {children}
    </aside>
  )
}
