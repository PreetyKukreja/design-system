import { ChevronDown } from 'lucide-react'
import * as React from 'react'
import { cn } from '../../lib/cn'

export function CollapsibleSection({
  title,
  defaultOpen = false,
  children,
}: {
  title: string
  defaultOpen?: boolean
  children: React.ReactNode
}) {
  const [open, setOpen] = React.useState(defaultOpen)

  return (
    <div className="border-b border-[var(--border)] pb-4 last:border-0 last:pb-0">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between gap-2 py-3 text-left"
      >
        <div className="text-[13px] font-[500] tracking-[-0.01em] text-[var(--text)]">{title}</div>
        <ChevronDown
          className={cn(
            'size-4 text-[var(--text-muted)] transition-transform duration-[var(--dur-2)]',
            open && 'rotate-180',
          )}
        />
      </button>
      {open && <div className="pt-2">{children}</div>}
    </div>
  )
}

