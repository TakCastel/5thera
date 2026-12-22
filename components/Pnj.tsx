import Link from 'next/link'

/** Lien vers la fiche d'un PNJ. */
export function Pnj({ slug, children }: { slug: string; children: React.ReactNode }) {
  return (
    <Link href={`/campagne/personnages/${slug}`} className="pnj">
      {children}
    </Link>
  )
}
