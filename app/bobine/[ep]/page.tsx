import type { Metadata } from 'next'
import Link from 'next/link'
import { BookPage } from '@/components/BookPage'
import { Element } from '@/components/ScriptFilm'
import { lireFilm, listerTextes } from '@/lib/film'

export const metadata: Metadata = {
  title: 'Beyond Nirn, shooting script',
  description: 'Shooting script.',
  robots: { index: false, follow: false }
}

export const dynamicParams = false

export function generateStaticParams() {
  const { episodes, film } = listerTextes()
  return [...episodes.map((e) => ({ ep: e.id })), ...(film ? [{ ep: 'film' }] : [])]
}

export default async function Page({ params }: { params: Promise<{ ep: string }> }) {
  const { ep } = await params
  const { sequences } = lireFilm(ep)
  const { episodes } = listerTextes()
  const suivant = episodes.find((e) => Number(e.id) === Number(ep) + 1)
  const actes = [...new Set(sequences.map((s) => s.acte))]
  return (
    <div lang="en">
      <BookPage>
        <div className="content">
          <Link href="/bobine" className="inline-block py-3">All episodes</Link>
          <details className="!mb-8 border-y border-ui-gold/20">
            <summary className="min-h-11 cursor-pointer py-3">Go to a scene</summary>
            {sequences.map((s) => (
              <a key={s.num} href={`#s${s.num}`} className="block py-2 text-sm">{s.num}. {s.titre}</a>
            ))}
          </details>
        </div>
        {actes.map((a) => (
          <section key={a} className="!mb-12">
            <h1 className="page-title">{a}</h1>
            <div className="content">
              {sequences.filter((s) => s.acte === a).map((s) => (
                <section key={s.num} id={`s${s.num}`} className="!mb-12 scroll-mt-24">
                  <h2 className="scene-title">{s.num}. {s.titre}</h2>
                  {s.blocs.map((b, i) => <Element key={i} b={b} />)}
                </section>
              ))}
            </div>
          </section>
        ))}
        {suivant ? <div className="content"><Link href={`/bobine/${suivant.id}`} className="inline-block py-3">Next: {suivant.titre}</Link></div> : null}
      </BookPage>
    </div>
  )
}
