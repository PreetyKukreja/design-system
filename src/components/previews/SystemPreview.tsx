import * as React from 'react'
import { Badge } from '../primitives/Badge'
import { Button } from '../primitives/Button'
import { Card } from '../primitives/Card'
import { Input } from '../primitives/Input'
import { cn } from '../../lib/cn'

export function SystemPreview() {
  const [hoveredButton, setHoveredButton] = React.useState<string | null>(null)
  const [focusedInput, setFocusedInput] = React.useState<string | null>(null)
  const [selectedCard, setSelectedCard] = React.useState(false)
  const [activeButton, setActiveButton] = React.useState<string | null>(null)

  return (
    <div className="space-y-8">
      {/* Buttons with States */}
      <div className="space-y-4">
        <div className="text-[12px] font-[500] text-[var(--text-muted)] mb-2">Buttons</div>
        <div className="flex flex-wrap items-center gap-3">
          <Button
            variant="primary"
            onMouseEnter={() => setHoveredButton('primary')}
            onMouseLeave={() => setHoveredButton(null)}
            onMouseDown={() => setActiveButton('primary')}
            onMouseUp={() => setActiveButton(null)}
            className={cn(
              hoveredButton === 'primary' && 'ring-2 ring-[var(--ring)]',
              activeButton === 'primary' && 'scale-[0.98]',
            )}
          >
            Primary
          </Button>
          <Button
            variant="ghost"
            onMouseEnter={() => setHoveredButton('ghost')}
            onMouseLeave={() => setHoveredButton(null)}
            onMouseDown={() => setActiveButton('ghost')}
            onMouseUp={() => setActiveButton(null)}
            className={cn(
              hoveredButton === 'ghost' && 'bg-[var(--surface-2)]',
              activeButton === 'ghost' && 'scale-[0.98]',
            )}
          >
            Secondary
          </Button>
          <Button
            variant="subtle"
            onMouseEnter={() => setHoveredButton('subtle')}
            onMouseLeave={() => setHoveredButton(null)}
            onMouseDown={() => setActiveButton('subtle')}
            onMouseUp={() => setActiveButton(null)}
            className={cn(
              hoveredButton === 'subtle' && 'bg-[var(--surface)]',
              activeButton === 'subtle' && 'scale-[0.98]',
            )}
          >
            Tertiary
          </Button>
          <Button variant="primary" disabled>
            Disabled
          </Button>
        </div>
      </div>

      {/* Card with Selection State */}
      <div className="space-y-4">
        <div className="text-[12px] font-[500] text-[var(--text-muted)] mb-2">Card States</div>
        <div className="grid grid-cols-2 gap-4">
          <Card
            className={cn(
              'p-6 cursor-pointer transition-all duration-[var(--dur-2)]',
              selectedCard
                ? 'border-2 border-[var(--accent)] bg-[color-mix(in_oklab,var(--accent)_8%,var(--surface))]'
                : 'border',
            )}
            onClick={() => setSelectedCard(!selectedCard)}
            onMouseEnter={(e) => {
              if (!selectedCard) {
                e.currentTarget.style.borderColor = 'var(--accent)'
              }
            }}
            onMouseLeave={(e) => {
              if (!selectedCard) {
                e.currentTarget.style.borderColor = 'var(--border)'
              }
            }}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <div className="text-[16px] font-[600] tracking-[-0.01em] mb-1">Card Title</div>
                <div className="text-[13px] leading-[1.5] text-[var(--text-muted)]">
                  {selectedCard ? 'Selected state' : 'Click to select'}
                </div>
              </div>
              <Badge>New</Badge>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="primary" size="sm">
                Action
              </Button>
              <Button variant="ghost" size="sm">
                Cancel
              </Button>
            </div>
          </Card>

          <Card className="p-6 border">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <div className="text-[16px] font-[600] tracking-[-0.01em] mb-1">Default</div>
                <div className="text-[13px] leading-[1.5] text-[var(--text-muted)]">
                  Standard card appearance
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Form with Focus States */}
      <div className="space-y-4">
        <div className="text-[12px] font-[500] text-[var(--text-muted)] mb-2">Form States</div>
        <div className="space-y-4">
          <div>
            <label className="block text-[12px] font-[500] tracking-[-0.01em] mb-2 text-[var(--text-muted)]">
              Default
            </label>
            <Input placeholder="you@example.com" />
          </div>
          <div>
            <label className="block text-[12px] font-[500] tracking-[-0.01em] mb-2 text-[var(--text-muted)]">
              Focus
            </label>
            <Input
              placeholder="Click to focus"
              onFocus={() => setFocusedInput('focus')}
              onBlur={() => setFocusedInput(null)}
              className={cn(focusedInput === 'focus' && 'ring-2 ring-[var(--ring)]')}
            />
          </div>
          <div>
            <label className="block text-[12px] font-[500] tracking-[-0.01em] mb-2 text-[var(--text-muted)]">
              Error
            </label>
            <Input
              placeholder="Invalid input"
              className="border-[var(--error)] focus:border-[var(--error)] focus:ring-[color-mix(in_oklab,var(--error)_32%,transparent)]"
            />
            <div className="mt-1 text-[11px] text-[var(--error)]">This field is required</div>
          </div>
          <div>
            <label className="block text-[12px] font-[500] tracking-[-0.01em] mb-2 text-[var(--text-muted)]">
              Disabled
            </label>
            <Input placeholder="Disabled input" disabled />
          </div>
        </div>
      </div>

      {/* Typography */}
      <div className="space-y-4">
        <div className="text-[12px] font-[500] text-[var(--text-muted)] mb-2">Typography</div>
        <div className="space-y-3">
          <h1 className="text-[24px] font-[600] tracking-[-0.02em]">Heading 1</h1>
          <h2 className="text-[20px] font-[600] tracking-[-0.01em]">Heading 2</h2>
          <p className="text-[13px] leading-[1.6] text-[var(--text)]">
            Body text uses neutral colors. Accent colors are for{' '}
            <a
              href="#"
              className="text-[var(--accent)] hover:underline font-[500] transition-colors"
              onClick={(e) => e.preventDefault()}
            >
              interactive links
            </a>
            .
          </p>
          <p className="text-[12px] leading-[1.5] text-[var(--text-muted)]">
            Muted text provides hierarchy without competing for attention.
          </p>
        </div>
      </div>
    </div>
  )
}
