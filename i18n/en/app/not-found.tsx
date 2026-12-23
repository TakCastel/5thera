import Link from 'next/link'
import { BookPage } from '@/components/BookPage'

export default function NotFound() {
  return (
    <BookPage>
      <h1 className="page-title">This page doesn’t exist</h1>
      <div className="content">
        <p>
          The map ends here. <Link href="/">Back to the home page</Link>
        </p>
      </div>
    </BookPage>
  )
}
