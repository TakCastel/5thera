import { BookPage } from '@/components/BookPage'
import { getArtworks } from '@/lib/art'

export const metadata = { title: 'Crédits des images' }

export default function Page() {
  return (
    <BookPage>
      <h1 className="page-title">Crédits des images</h1>
      <div className="content">
        <p>
          Les peintres et les graveurs de cette liste n’ont jamais entendu parler de Tamriel. Pourtant, en regardant leurs montagnes et leurs prisons, nous avons eu l’impression de reconnaître les lieux de la campagne. Leurs œuvres sont dans le domaine public, ce qui permet à tout le monde de les utiliser. Nous les avons trouvées sur Wikimedia Commons, et chaque lien vous y emmène pour les regarder en grand.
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
          The Elder Scrolls, Tamriel et Nirn appartiennent à Bethesda Softworks. Ce site a été fait par des joueurs qui aiment ce monde. Il est gratuit, et Bethesda n’y a pas participé.
        </p>
      </div>
    </BookPage>
  )
}
