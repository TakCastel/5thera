/** Une réplique de PNJ, à dire telle quelle ou à adapter. */
export function Replique({ de, children }: { de?: React.ReactNode; children: React.ReactNode }) {
  return (
    <blockquote className="replique">
      <p>{children}</p>
      {de ? <footer>{de}</footer> : null}
    </blockquote>
  )
}
