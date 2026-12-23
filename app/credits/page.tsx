import { BookPage } from '@/components/BookPage'
import { getArtworks } from '@/lib/art'

export const metadata = { title: 'Crédits des images' }

export default function Page() {
  return (
    <BookPage>
      <h1 className="page-title">Crédits des images</h1>
      <div className="content">
        <p>
          Des artistes ont peint ou gravé toutes les images de ce site, il y a longtemps. Leurs œuvres sont aujourd’hui dans le
          domaine public, et nous les avons trouvées sur Wikimedia Commons. Allez voir les originaux, ils sont encore plus
          beaux en grand.
        </p>
      </div>
      <ul className="entry-list">
        {getArtworks().map((a) => (
          <li key={a.id} className="py-3">
            <cite className="not-italic font-semibold">{a.title}</cite>, {a.artist}, {a.date}.{' '}
            <a href={a.page} target="_blank" rel="noreferrer" className="!inline !p-0 text-ui-gold underline underline-offset-4">
              Voir la source
            </a>
          </li>
        ))}
      </ul>
      <div className="content">
        <p className="mt-10">
          The Elder Scrolls, Tamriel et Nirn appartiennent à Bethesda Softworks. Des fans ont fait ce site pour le plaisir.
          Il est gratuit et n’a aucun lien avec Bethesda.
        </p>
      </div>
    </BookPage>
  )
}
