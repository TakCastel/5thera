'use client'

import * as React from 'react'
import { cn } from '@/lib/cn'

type Variant = 'primary' | 'secondary'

export function Button({
  className,
  variant = 'primary',
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button
      className={cn('ui-button', variant === 'primary' ? 'ui-button--primary' : 'ui-button--secondary', className)}
      {...props}
    />
  )
}

