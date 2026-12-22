import * as React from 'react'
import { cn } from '@/lib/cn'

export function Input({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn('ui-input', className)} {...props} />
}

export function Textarea({ className, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn('ui-input ui-textarea', className)} {...props} />
}

/** Champ avec son étiquette et, au besoin, une aide. */
export function Field({ label, help, children }: { label: string; help?: string; children: React.ReactNode }) {
  return (
    <label className="ui-field">
      <span className="ui-field-label">{label}</span>
      {help ? <span className="ui-field-help">{help}</span> : null}
      {children}
    </label>
  )
}
