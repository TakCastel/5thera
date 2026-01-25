import Link from 'next/link'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'

export default function NotFound() {
  return (
    <BookPage>
      <h1 className="page-title">Page not found</h1>

      <BookSection>
        <p>The page you are looking for does not exist.</p>
        <p>
          <Link href="/">Back to home</Link>
        </p>
      </BookSection>
    </BookPage>
  )
}

