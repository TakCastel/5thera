import { cn } from '@/lib/cn'

export function BookPage({ children, className }: { children: React.ReactNode; className?: string }) {
  return <article className={cn('page', className)}>{children}</article>
}
