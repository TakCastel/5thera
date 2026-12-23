import type { Metadata } from 'next'
import Link from 'next/link'
import { BookPage } from '@/components/BookPage'
import { Copier } from '@/components/Copier'
import { lireReferences, listerTextes } from '@/lib/film'

// Page sans lien nulle part sur le site : on y entre par son adresse.
export const metadata: Metadata = {
  title: 'Beyond Nirn, the series',
  description: 'Shooting script.',
  robots: { index: false, follow: false }
}

export default function Page() {
  const film = lireReferences()
  const { episodes, film: ilYAUnFilm } = listerTextes()
  const fiches = (titre: string, liste: typeof film.lieux) => (
    <details className="border-t border-ui-gold/20">
      <summary className="min-h-11 cursor-pointer py-3">{titre} ({liste.length})</summary>
      {liste.map((r) => (
        <div key={r.id} className="mb-5">
          <p className="!mb-0"><strong>{r.nom}</strong></p>
          <p className="!mb-0 text-sm text-ui-muted" lang="en">{r.en}</p>
          <Copier nom="Copy" texte={`${r.en}. ${film.style}`} />
        </div>
      ))}
    </details>
  )
  return (
    <div lang="en">
      <BookPage>
        <h1 className="page-title">Beyond Nirn</h1>
        <div className="content">
          <p>
            A series in fifteen episodes. Under each shot of the script is a complete prompt, ready to paste into a video AI. It already contains the look of the series, the physical description of the characters, and the lines spoken in the shot.
          </p>
        </div>
        <ul className="mb-10 divide-y divide-ui-gold/15 border-y border-ui-gold/15">
          <li>
            <Link href="/bobine/trailer" className="block py-4">
              <span className="block font-semibold">The trailer</span>
              <span className="block text-sm text-ui-muted">Pictures, movement, voices, and music, ready to make</span>
            </Link>
          </li>
          {episodes.map((e) => (
            <li key={e.id}>
              <Link href={`/bobine/${e.id}`} className="block py-4">
                <span className="block font-semibold">{e.titre}</span>
                <span className="block text-sm text-ui-muted">{e.scenes} scenes, {e.plans} shots</span>
              </Link>
            </li>
          ))}
          {ilYAUnFilm ? (
            <li>
              <Link href="/bobine/film" className="block py-4">
                <span className="block font-semibold">The film</span>
                <span className="block text-sm text-ui-muted">The same story, shorter, in a single film</span>
              </Link>
            </li>
          ) : null}
        </ul>
        <div className="content">
          <p>
            To keep the same faces from one shot to the next, first generate one picture of each character from its sheet, then give that picture to the video AI along with the prompt.
          </p>
          <details className="border-t border-ui-gold/20">
            <summary className="min-h-11 cursor-pointer py-3">Look of the series</summary>
            <p>{film.style}</p>
            <Copier nom="Copy" texte={film.style} />
          </details>
          {fiches('Characters, creatures, and objects', film.personnages)}
          {fiches('Locations', film.lieux)}
        </div>
      </BookPage>
    </div>
  )
}
