import { HelpCircle, Info } from 'lucide-react'
import * as React from 'react'
import { Tooltip } from './Tooltip'
import { cn } from '../../lib/cn'

export function HelpText({
  children,
  icon = 'info',
  className,
}: {
  children: React.ReactNode
  icon?: 'info' | 'help'
  className?: string
}) {
  const Icon = icon === 'info' ? Info : HelpCircle
  return (
    <div className={cn('flex items-start gap-2', className)}>
      <Icon className="mt-0.5 size-4 shrink-0 text-[var(--text-muted)]" />
      <div className="min-w-0 text-[12px] leading-[1.5] text-[var(--text-muted)]">{children}</div>
    </div>
  )
}

export function HelpTextWithTooltip({
  label,
  tooltip,
  icon = 'info',
}: {
  label: string
  tooltip: React.ReactNode
  icon?: 'info' | 'help'
}) {
  const Icon = icon === 'info' ? Info : HelpCircle
  return (
    <Tooltip content={tooltip}>
      <div className="flex items-center gap-1.5">
        <span className="text-[12px] font-[560] tracking-[-0.01em] text-[var(--text)]">{label}</span>
        <Icon className="size-3.5 text-[var(--text-muted)]" />
      </div>
    </Tooltip>
  )
}

