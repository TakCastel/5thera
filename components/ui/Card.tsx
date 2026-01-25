import { cn } from '@/lib/cn'

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div 
      className={cn(
        'relative p-6 border border-ui-gold/10 bg-ui-surface/40 backdrop-blur-md transition-all duration-500 hover:border-ui-gold/30 group',
        className
      )} 
      {...props} 
    >
      {/* Petit accent ornemental au survol */}
      <div className="absolute top-0 left-0 w-0 h-[1px] bg-ui-gold/40 transition-all duration-500 group-hover:w-full" />
      <div className="absolute bottom-0 right-0 w-0 h-[1px] bg-ui-gold/40 transition-all duration-500 group-hover:w-full" />
    </div>
  )
}

export function CardBody({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('ui-card-body', className)} {...props} />
}

