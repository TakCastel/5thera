import * as React from 'react'
import { cn } from '@/lib/cn'

type ChoiceButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & { selected?: boolean }

/** Bouton de choix exclusif : peuple, lignée, pronom. */
export function ChoiceButton({ selected = false, className, ...props }: ChoiceButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={cn('ui-choice', selected && 'ui-choice--selected', className)}
      {...props}
    />
  )
}

type ChoiceCheckboxProps = {
  checked: boolean
  disabled?: boolean
  onChange: () => void
  children: React.ReactNode
}

/** Case à cocher présentée comme une carte. */
export function ChoiceCheckbox({ checked, disabled = false, onChange, children }: ChoiceCheckboxProps) {
  return (
    <label className={cn('ui-choice ui-choice--card', checked && 'ui-choice--selected', disabled && 'ui-choice--disabled')}>
      <input type="checkbox" className="sr-only" checked={checked} disabled={disabled} onChange={onChange} />
      {children}
    </label>
  )
}
