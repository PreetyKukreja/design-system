import * as React from 'react'
import { cn } from '../../lib/cn'

export function Input({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        'h-9 w-full rounded-[8px] border border-[var(--border)] bg-[var(--surface)] px-3',
        'text-[13px] text-[var(--text)] placeholder:text-[var(--text-faint)]',
        'transition-colors duration-[var(--dur-2)] ease-[var(--ease-out)]',
        'focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--ring)]',
        className,
      )}
      {...props}
    />
  )
}



