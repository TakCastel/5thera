import type { Metadata } from 'next'
import { BookPage } from '@/components/BookPage'
import { Copier } from '@/components/Copier'
import { lireFilm, type Bloc } from '@/lib/film'

// Page sans lien nulle part sur le site : on y entre par son adresse.
export const metadata: Metadata = {
  title: 'Beyond Nirn, shooting script',
  description: 'Shooting script.',
  robots: { index: false, follow: false }
}

const paraphrase = 'text-ui-muted'

function Element({ b }: { b: Bloc }) {
  if (b.type === 'plan')
    return (
      <div className="my-6 border-l border-ui-gold/30 pl-4">
        <p className="!mb-1 text-sm text-ui-gold">Shot {b.num}. {b.cadre}</p>
        <p className="!mb-0">{b.texte}</p>
        {b.instruction ? (
          <details className="mt-1">
            <summary className="min-h-11 cursor-pointer py-2.5 text-sm text-ui-muted">Video AI prompt</summary>
            <p className="!mb-1 text-sm">{b.instruction}</p>
            {b.dit?.length ? <p className="!mb-1 text-sm" lang="en">Spoken dialogue: {b.dit.join(' ')}</p> : null}
            <Copier nom="Copy" texte={b.dit?.length ? `${b.instruction}\nSpoken dialogue: ${b.dit.join(' ')}` : b.instruction} />
          </details>
        ) : null}
      </div>
    )
  if (b.type === 'replique')
    return (
      <div className="mx-auto my-5 max-w-md">
        <p className="!mb-0 text-center font-semibold tracking-wide">
          {b.nom}
          {b.jeu ? <span className={`font-normal italic ${paraphrase}`}> ({b.jeu})</span> : null}
        </p>
        <p className="!mb-0 whitespace-pre-line text-center">{b.texte}</p>
      </div>
    )
  if (b.type === 'transition') return <p className="my-6 text-right text-sm tracking-wide text-ui-gold">{b.texte}</p>
  return <p>{b.texte}</p>
}

export default function Page() {
  const film = lireFilm()
  const actes = [...new Set(film.sequences.map((s) => s.acte))]
  const plans = film.sequences.flatMap((s) => s.blocs).filter((b) => b.type === 'plan').length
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
          Shooting script. {film.sequences.length} scenes, {plans} shots. Under each shot is a complete prompt, ready to paste into a video AI. It already contains the look of the film, the physical description of the characters, and the lines spoken in the shot.
        </p>
        <p>
          To keep the same faces from one shot to the next, first generate one picture of each character from its sheet, then give that picture to the video AI along with the prompt.
        </p>
        <details className="border-t border-ui-gold/20">
          <summary className="min-h-11 cursor-pointer py-3">Look of the film</summary>
          <p lang="en">{film.style}</p>
          <Copier nom="Copy" texte={film.style} />
        </details>
        {fiches('Characters, creatures, and objects', film.personnages)}
        {fiches('Locations', film.lieux)}
        <details className="!mb-10 border-y border-ui-gold/20">
          <summary className="min-h-11 cursor-pointer py-3">Go to a scene</summary>
          {film.sequences.map((s) => (
            <a key={s.num} href={`#s${s.num}`} className="block py-2 text-sm">{s.num}. {s.titre}</a>
          ))}
        </details>
      </div>
      {actes.map((a) => (
        <section key={a} className="!mb-12">
          <h2 className="book-section-title">{a}</h2>
          <div className="content">
            {film.sequences.filter((s) => s.acte === a).map((s) => (
              <section key={s.num} id={`s${s.num}`} className="!mb-12 scroll-mt-24">
                <h3 className="scene-title">{s.num}. {s.titre}</h3>
                {s.blocs.map((b, i) => <Element key={i} b={b} />)}
              </section>
            ))}
          </div>
        </section>
      ))}
    </BookPage>
    </div>
  )
}
