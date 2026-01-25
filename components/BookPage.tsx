export function BookPage({ children }: { children: React.ReactNode }) {
  return (
    <div className="book-page max-w-4xl mx-auto">
      <div className="relative p-8 sm:p-12 border border-ui-gold/10 bg-ui-surface/20 backdrop-blur-sm">
        {/* Ornements de coins */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-ui-gold/40" />
        <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-ui-gold/40" />
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-ui-gold/40" />
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-ui-gold/40" />
        
        <div className="relative z-10">{children}</div>
      </div>
    </div>
  )
}

