import { motion } from 'framer-motion'
import { Moon, Sun, Palette, Type, Box, Download } from 'lucide-react'
import * as React from 'react'
import { useThemeMode } from '../../hooks/useThemeMode'
import { cn } from '../../lib/cn'
import { Button } from '../primitives/Button'

type NavKey = 'color' | 'typography' | 'components' | 'export'

export function AppShell({ children }: { children: React.ReactNode }) {
  const { mode, setMode } = useThemeMode()
  const [active] = React.useState<NavKey>('color')
  const [showReference, setShowReference] = React.useState(false)

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <div className="mx-auto flex min-h-screen w-full max-w-[1200px] gap-8 px-8 py-8">
        {/* Sidebar - Minimal */}
        <aside className="w-[240px] shrink-0">
          <div className="sticky top-8">
            {/* Logo & Brand */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2">
                <div className="text-[16px] font-[600] tracking-[-0.02em]">SystemHue</div>
              </div>
              <Button
                variant="subtle"
                size="icon"
                aria-label="Toggle theme"
                onClick={() => setMode(mode === 'dark' ? 'light' : 'dark')}
              >
                {mode === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />}
              </Button>
            </div>

            {/* Navigation */}
            <nav className="flex flex-col gap-1 mb-6">
              <NavItem active={active === 'color'} icon={Palette} label="Color" />
              <NavItem disabled icon={Type} label="Typography" />
              <NavItem disabled icon={Box} label="Components" />
              <NavItem disabled icon={Download} label="Export" />
            </nav>

            {/* Quick Reference - Collapsible */}
            <div className="border-t border-[var(--border)] pt-6">
              <button
                type="button"
                onClick={() => setShowReference(!showReference)}
                className="text-[12px] font-[500] text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
              >
                {showReference ? 'Hide' : 'Show'} reference
              </button>
              {showReference && (
                <div className="mt-4 space-y-3 text-[11px] leading-[1.5] text-[var(--text-muted)]">
                  <div>
                    <code className="text-[10px] font-[500]">600</code> → Primary actions
                  </div>
                  <div>
                    <code className="text-[10px] font-[500]">700–900</code> → Text on light
                  </div>
                  <div>
                    <code className="text-[10px] font-[500]">50–200</code> → Backgrounds
                  </div>
                  <div>
                    <code className="text-[10px] font-[500]">100–300</code> → Surfaces
                  </div>
                </div>
              )}
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  )
}

function NavItem({
  active,
  disabled,
  icon: Icon,
  label,
}: {
  active?: boolean
  disabled?: boolean
  icon: React.ComponentType<{ className?: string }>
  label: string
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={cn(
        'relative w-full rounded-[8px] px-2.5 py-2 text-left transition-colors',
        'duration-[var(--dur-2)] ease-[var(--ease-out)]',
        disabled
          ? 'cursor-not-allowed text-[var(--text-faint)]'
          : 'text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--surface)]',
        active && 'text-[var(--text)]',
      )}
    >
      {active ? (
        <motion.div
          layoutId="nav-active"
          className="absolute inset-0 rounded-[8px] bg-[var(--surface)]"
          transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
        />
      ) : null}
      <div className="relative flex items-center gap-2.5">
        <Icon className="size-4 shrink-0" />
        <div className="text-[13px] font-[500] tracking-[-0.01em]">{label}</div>
      </div>
    </button>
  )
}
