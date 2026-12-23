/** Cas moins fréquents, repliés pour ne pas couper le récit. */
export function Autrement({ titre = 'If things go differently', children }: { titre?: string; children: React.ReactNode }) {
  return (
    <details className="autrement">
      <summary>{titre}</summary>
      <div>{children}</div>
    </details>
  )
}
