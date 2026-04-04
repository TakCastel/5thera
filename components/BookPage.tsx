import { cn } from '@/lib/cn'

export function BookPage({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('book-page max-w-4xl mx-auto', className)}>
      <div className="relative p-4 sm:p-6 border border-ui-gold/10 bg-ui-surface/20 backdrop-blur-sm flex flex-col min-h-0 flex-1">
        {/* Ornements de coins */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-ui-gold/40 pointer-events-none" />
        <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-ui-gold/40 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-ui-gold/40 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-ui-gold/40 pointer-events-none" />
        
        <div className="relative z-10 flex flex-col flex-1 min-h-0">{children}</div>
      </div>
    </div>
  )
}

