import type { Metadata } from 'next'
import { BookPage } from '@/components/BookPage'
import { Copier } from '@/components/Copier'
import { lireFilm, type Bloc } from '@/lib/film'

// Page sans lien nulle part sur le site : on y entre par son adresse.
export const metadata: Metadata = {
  title: 'Le film',
  description: 'Beyond Nirn, script et découpage.',
  robots: { index: false, follow: false }
}

const paraphrase = 'text-ui-muted'

function Element({ b }: { b: Bloc }) {
  if (b.type === 'plan')
    return (
      <div className="my-6 border-l border-ui-gold/30 pl-4">
        <p className="!mb-1 text-sm text-ui-gold">Plan {b.num}. {b.cadre}</p>
        <p className="!mb-0">{b.texte}</p>
        {b.instruction ? (
          <details className="mt-1">
            <summary className="min-h-11 cursor-pointer py-2.5 text-sm text-ui-muted">Instruction pour l’IA vidéo</summary>
            <p className="!mb-1 text-sm" lang="en">{b.instruction}</p>
            {b.dit?.length ? <p className="!mb-1 text-sm" lang="en">Spoken dialogue: {b.dit.join(' ')}</p> : null}
            <Copier texte={b.dit?.length ? `${b.instruction}\nSpoken dialogue: ${b.dit.join(' ')}` : b.instruction} />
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
        <p className="!mb-0 whitespace-pre-line text-center" lang="en">{b.texte}</p>
        {b.fr && b.fr !== b.texte ? <p className={`!mb-0 whitespace-pre-line text-center text-sm italic ${paraphrase}`}>{b.fr}</p> : null}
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
          <p className="!mb-0"><strong>{r.nom}.</strong> {r.fr}</p>
          <p className="!mb-0 text-sm text-ui-muted" lang="en">{r.en}</p>
          <Copier texte={`${r.en}. ${film.style}`} />
        </div>
      ))}
    </details>
  )
  return (
    <BookPage>
      <h1 className="page-title">Beyond Nirn</h1>
      <div className="content">
        <p>
          Script et découpage du film : {film.sequences.length} séquence{film.sequences.length > 1 ? "s" : ""} et {plans} plans. Les dialogues sont en anglais, avec la version française dessous. Sous chaque plan, une instruction complète est prête à copier dans une IA vidéo : elle contient déjà le style, la description des personnages et les répliques du plan.
        </p>
        <p>
          Pour garder les mêmes visages d’un plan à l’autre, commencez par générer une image de chaque personnage avec sa fiche, puis donnez cette image à l’IA vidéo en même temps que l’instruction.
        </p>
        <details className="border-t border-ui-gold/20">
          <summary className="min-h-11 cursor-pointer py-3">Style commun à tous les plans</summary>
          <p lang="en">{film.style}</p>
          <Copier texte={film.style} />
        </details>
        {fiches('Personnages, créatures et objets', film.personnages)}
        {fiches('Lieux', film.lieux)}
        <details className="!mb-10 border-y border-ui-gold/20">
          <summary className="min-h-11 cursor-pointer py-3">Aller à une séquence</summary>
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
  )
}
