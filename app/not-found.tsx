import Link from 'next/link'
import { BookPage } from '@/components/BookPage'

export default function NotFound() {
  return (
    <BookPage>
      <h1 className="page-title">Cette page n’existe pas</h1>
      <div className="content">
        <p>
          La carte s’arrête ici. <Link href="/">Revenir à l’accueil</Link>
        </p>
      </div>
    </BookPage>
  )
}
