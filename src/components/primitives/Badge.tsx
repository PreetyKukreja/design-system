import * as React from 'react'
import { cn } from '../../lib/cn'

export function Badge({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-[999px] border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1',
        'text-[12px] font-[560] tracking-[-0.01em] text-[var(--text)]',
        className,
      )}
      {...props}
    />
  )
}



