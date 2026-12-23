/** Cas moins fréquents, repliés pour ne pas couper le récit. */
export function Autrement({ titre = 'Si ça tourne autrement', children }: { titre?: string; children: React.ReactNode }) {
  return (
    <details className="autrement">
      <summary>{titre}</summary>
      <div>{children}</div>
    </details>
  )
}
