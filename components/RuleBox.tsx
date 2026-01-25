export function RuleBox({
  title,
  children
}: {
  title?: string
  children: React.ReactNode
}) {
  return (
    <div className="my-12 relative p-8 border border-ui-gold/20 bg-ui-gold/5 backdrop-blur-sm">
      <div className="absolute -top-3 left-6 bg-ui-bg px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-ui-gold/60">
        Campaign Note
      </div>
      {title ? <h3 className="text-sm font-bold text-ui-gold uppercase tracking-widest mb-4" style={{ fontFamily: 'Cinzel' }}>{title}</h3> : null}
      <div className="content text-sm italic opacity-90">{children}</div>
    </div>
  )
}

