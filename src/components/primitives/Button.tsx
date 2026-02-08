import * as React from 'react'
import { cn } from '../../lib/cn'

type Variant = 'primary' | 'ghost' | 'subtle'
type Size = 'sm' | 'md' | 'icon'

export function Button({
  className,
  variant = 'ghost',
  size = 'md',
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  size?: Size
}) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 whitespace-nowrap',
        'rounded-[12px] border text-[13px] font-[560] tracking-[-0.01em]',
        'transition-colors duration-[var(--dur-2)] ease-[var(--ease-out)]',
        'disabled:pointer-events-none disabled:opacity-50',
        size === 'sm' && 'h-8 px-3',
        size === 'md' && 'h-9 px-3.5',
        size === 'icon' && 'h-9 w-9 px-0',
        variant === 'primary' &&
          'border-transparent bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-700)]',
        variant === 'ghost' &&
          'border-[var(--border)] bg-transparent text-[var(--text)] hover:bg-[var(--surface-2)]',
        variant === 'subtle' &&
          'border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)] hover:bg-[var(--surface)]',
        className,
      )}
      {...props}
    />
  )
}



