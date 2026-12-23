import { BookPage } from '@/components/BookPage'
import { getArtworks } from '@/lib/art'

export const metadata = { title: 'Image credits' }

export default function Page() {
  return (
    <BookPage>
      <h1 className="page-title">Image credits</h1>
      <div className="content">
        <p>
          The painters and engravers on this list never heard of Tamriel. Yet when we looked at their mountains and their prisons, we felt we recognized the places in the campaign. Their works are in the public domain, so anyone can use them. We found them on Wikimedia Commons, and each link takes you there to see the picture full size.
        </p>
      </div>
      <ul className="entry-list">
        {getArtworks().map((a) => (
          <li key={a.id} className="py-3">
            <cite className="not-italic font-semibold">{a.title}</cite>, {a.artist}, {a.date}.{' '}
            <a href={a.page} target="_blank" rel="noreferrer" className="!inline !p-0 text-ui-gold underline underline-offset-4">
              View source
            </a>
          </li>
        ))}
      </ul>
      <div className="content">
        <p className="mt-10">
          The Elder Scrolls, Tamriel, and Nirn belong to Bethesda Softworks. This site was made by players who love that world. It is free, and Bethesda had no part in it.
        </p>
      </div>
    </BookPage>
  )
}
