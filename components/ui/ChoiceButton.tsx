'use client'

import * as React from 'react'
import { cn } from '@/lib/cn'

/**
 * Bouton réutilisable au thème or/sombre, aligné sur les boutons d'étapes (1, 2, 3...).
 * Utilisé pour : numéros d'étape, sélection de race/sous-race, compétences, navigation.
 */
const styles = {
  base: 'border transition-colors font-medium',
  default: 'border-ui-gold/40 text-ui-muted hover:border-ui-gold/50 hover:bg-ui-gold/5',
  selected: 'border-ui-gold bg-ui-gold/10 text-ui-gold',
  disabled: 'border-ui-gold/20 text-ui-muted cursor-not-allowed opacity-60',
} as const

const sizeStyles = {
  sm: 'shrink-0 min-w-[2rem] px-2.5 py-1.5 text-sm',
  md: 'px-4 py-2.5 text-sm',
  lg: 'w-full p-3 text-left text-sm',
  card: 'block p-3 border text-left text-sm',
} as const

type ChoiceButtonProps = Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  selected?: boolean
  size?: keyof typeof sizeStyles
  children: React.ReactNode
}

export function ChoiceButton({
  selected = false,
  disabled = false,
  size = 'md',
  className,
  children,
  ...props
}: ChoiceButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={cn(
        styles.base,
        'rounded-sm',
        sizeStyles[size],
        disabled && styles.disabled,
        !disabled && selected && styles.selected,
        !disabled && !selected && styles.default,
        className
      )}
      style={{ fontFamily: 'Inter, sans-serif' }}
      {...props}
    >
      {children}
    </button>
  )
}

type ChoiceLabelProps = Omit<React.LabelHTMLAttributes<HTMLLabelElement>, 'children'> & {
  selected?: boolean
  disabled?: boolean
  children: React.ReactNode
}

/**
 * Version label pour checkbox/radio, même style que ChoiceButton.
 */
export function ChoiceLabel({
  selected = false,
  disabled = false,
  className,
  children,
  ...props
}: ChoiceLabelProps) {
  return (
    <label
      className={cn(
        styles.base,
        'rounded-sm cursor-pointer',
        sizeStyles.card,
        disabled && 'opacity-55 cursor-not-allowed',
        !disabled && selected && styles.selected,
        !disabled && !selected && styles.default,
        className
      )}
      style={{ fontFamily: 'Inter, sans-serif' }}
      {...props}
    >
      {children}
    </label>
  )
}
