import * as TooltipPrimitive from '@radix-ui/react-tooltip'
import * as React from 'react'
import { cn } from '../../lib/cn'

export function Tooltip({
  children,
  content,
  side = 'top',
  delayDuration = 200,
}: {
  children: React.ReactElement
  content: React.ReactNode
  side?: 'top' | 'right' | 'bottom' | 'left'
  delayDuration?: number
}) {
  return (
    <TooltipPrimitive.Provider delayDuration={delayDuration}>
      <TooltipPrimitive.Root>
        <TooltipPrimitive.Trigger asChild>{children}</TooltipPrimitive.Trigger>
        <TooltipPrimitive.Portal>
          <TooltipPrimitive.Content
            side={side}
            sideOffset={8}
            className={cn(
              'z-50 max-w-[280px] rounded-[12px] border border-[var(--border)]',
              'bg-[var(--surface)] px-3 py-2 text-[12px] leading-[1.5] text-[var(--text)]',
              'shadow-[var(--shadow-2)]',
              'will-change-[transform,opacity]',
            )}
          >
            {content}
            <TooltipPrimitive.Arrow className="fill-[var(--surface)]" />
          </TooltipPrimitive.Content>
        </TooltipPrimitive.Portal>
      </TooltipPrimitive.Root>
    </TooltipPrimitive.Provider>
  )
}

