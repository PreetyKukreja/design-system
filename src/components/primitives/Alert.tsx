import * as React from 'react'
import { cn } from '../../lib/cn'

type Tone = 'neutral' | 'success' | 'warning' | 'error'

export function Alert({
  className,
  tone = 'neutral',
  title,
  children,
}: {
  className?: string
  tone?: Tone
  title: string
  children?: React.ReactNode
}) {
  const toneVar =
    tone === 'success'
      ? 'var(--success)'
      : tone === 'warning'
        ? 'var(--warning)'
        : tone === 'error'
          ? 'var(--error)'
          : 'var(--accent)'

  return (
    <div
      className={cn(
        'rounded-[14px] border border-[var(--border)] bg-[var(--surface)] p-3.5',
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <div
          className="mt-1 size-2.5 rounded-full"
          style={{ background: toneVar }}
          aria-hidden="true"
        />
        <div className="min-w-0">
          <div className="text-[13px] font-[580] tracking-[-0.01em]">{title}</div>
          {children ? (
            <div className="mt-1 text-[12px] leading-[1.5] text-[var(--text-muted)]">
              {children}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}



