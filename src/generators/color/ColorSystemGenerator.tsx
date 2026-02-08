import * as Tabs from '@radix-ui/react-tabs'
import * as Slider from '@radix-ui/react-slider'
import { Check, Copy, Download, RotateCcw, Undo2, Redo2 } from 'lucide-react'
import * as React from 'react'
import { Button } from '../../components/primitives/Button'
import { Input } from '../../components/primitives/Input'
import { IntentSelector } from '../../components/ui/IntentSelector'
import { CollapsibleSection } from '../../components/ui/CollapsibleSection'
import { SystemPreview } from '../../components/previews/SystemPreview'
import { useDebounce } from '../../hooks/useDebounce'
import { useHistory } from '../../hooks/useHistory'
import { useKeyboardShortcuts } from '../../hooks/useKeyboardShortcuts'
import { useLocalStorageState } from '../../hooks/useLocalStorage'
import { cn } from '../../lib/cn'
import { bestTextOn } from '../../system/color/contrast'
import {
  generateAccentScale,
  type AccentScale,
  type AccentStep,
} from '../../system/color/generateAccentScale'
import { normalizeHex } from '../../system/color/hex'
import {
  classifyScale,
  getRecommendedToken,
  type TokenClassification,
} from '../../system/color/tokenClassification'
import { type IntentMood, getMoodConfig } from '../../system/intent/moodSystem'
import { applyCssVars } from '../../system/themes/applyCssVars'
import { copyToClipboard, downloadFile } from '../../utils/export'

const NEAR_BLACK = '#0a0a0a'
const WHITE = '#ffffff'
const DEFAULT_COLOR = '#4f46e5'
const DEFAULT_MOOD: IntentMood = 'calm'

interface ConfigState {
  accentColor: string
  mood: IntentMood
  chromaStrength: number
  lightnessBias: number
}

export function ColorSystemGenerator() {
  // Load from localStorage or use defaults
  const [savedConfig, setSavedConfig] = useLocalStorageState<ConfigState>('systemhue-config', {
    accentColor: DEFAULT_COLOR,
    mood: DEFAULT_MOOD,
    chromaStrength: 1,
    lightnessBias: 0,
  })

  const [rawHex, setRawHex] = React.useState(savedConfig.accentColor)
  const [mood, setMood] = React.useState<IntentMood>(savedConfig.mood)
  const [chromaStrength, setChromaStrength] = React.useState(savedConfig.chromaStrength)
  const [lightnessBias, setLightnessBias] = React.useState(savedConfig.lightnessBias)

  // Debounce hex input
  const debouncedHex = useDebounce(rawHex, 300)
  const accentHex = normalizeHex(debouncedHex) ?? DEFAULT_COLOR

  // History management - initialize with saved config
  const history = useHistory<ConfigState>(savedConfig)

  // Save to localStorage when config changes
  React.useEffect(() => {
    setSavedConfig({
      accentColor: accentHex,
      mood,
      chromaStrength,
      lightnessBias,
    })
  }, [accentHex, mood, chromaStrength, lightnessBias, setSavedConfig])

  // Update history when config changes (debounced to avoid too many entries)
  const historyTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  React.useEffect(() => {
    if (historyTimeoutRef.current) {
      clearTimeout(historyTimeoutRef.current)
    }
    historyTimeoutRef.current = setTimeout(() => {
      history.push({
        accentColor: accentHex,
        mood,
        chromaStrength,
        lightnessBias,
      })
    }, 500)
    return () => {
      if (historyTimeoutRef.current) {
        clearTimeout(historyTimeoutRef.current)
      }
    }
  }, [accentHex, mood, chromaStrength, lightnessBias, history])

  const moodConfig = getMoodConfig(mood)

  // Apply mood settings when mood changes
  React.useEffect(() => {
    setChromaStrength(moodConfig.chromaStrength)
    setLightnessBias(moodConfig.lightnessBias)
  }, [mood])

  // Generate scale
  const scale = React.useMemo(
    () =>
      generateAccentScale(accentHex, {
        chromaStrength,
        lightnessBias,
      }),
    [accentHex, chromaStrength, lightnessBias],
  )

  // Classify tokens
  const classifications = React.useMemo(() => classifyScale(scale), [scale])

  // Get recommended tokens
  const recommendedTokens = React.useMemo(
    () => ({
      text: getRecommendedToken(classifications, 'text-on-light'),
      background: getRecommendedToken(classifications, 'background'),
      interactive: getRecommendedToken(classifications, 'interactive'),
    }),
    [classifications],
  )

  const accentText = React.useMemo(
    () => bestTextOn(scale[600], [WHITE, NEAR_BLACK]).color,
    [scale],
  )

  // Apply CSS variables
  React.useEffect(() => {
    const vars: Record<string, string> = {
      '--accent': scale[600],
      '--accent-contrast': accentText,
    }
    for (const [k, v] of Object.entries(scaleToCssVars(scale))) vars[k] = v
    applyCssVars(vars)
  }, [scale, accentText])

  // Export formats
  const exports = React.useMemo(
    () => ({
      css: toCssExport(scale, accentText),
      json: toJsonExport(scale, accentText, classifications),
      tailwind: toTailwindExport(scale),
    }),
    [scale, accentText, classifications],
  )

  // Keyboard shortcuts
  useKeyboardShortcuts([
    {
      key: 'z',
      meta: true,
      handler: () => history.undo(),
      description: 'Undo',
    },
    {
      key: 'z',
      meta: true,
      shift: true,
      handler: () => history.redo(),
      description: 'Redo',
    },
    {
      key: 'Escape',
      handler: () => {
        setRawHex(DEFAULT_COLOR)
        setMood(DEFAULT_MOOD)
        setChromaStrength(1)
        setLightnessBias(0)
        history.reset({
          accentColor: DEFAULT_COLOR,
          mood: DEFAULT_MOOD,
          chromaStrength: 1,
          lightnessBias: 0,
        })
      },
      description: 'Reset to defaults',
    },
  ])

  const ok = normalizeHex(rawHex) !== null
  const hasError = !ok && rawHex.trim() !== ''

  return (
    <div className="flex flex-col gap-8" style={{ minHeight: 'calc(100vh - 64px)' }}>
      {/* Preview Panel - Dominant, Always Visible */}
      <div className="flex-1 min-h-0">
        <div className="h-full rounded-[16px] border border-[var(--border)] bg-[var(--surface)] p-8 overflow-auto">
          <SystemPreview />
        </div>
      </div>

      {/* Controls Panel - Secondary, Below Preview */}
      <div className="space-y-6">
        {/* Primary Controls - Always Visible */}
        <div className="grid grid-cols-2 gap-6">
          {/* Accent Color */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="text-[12px] font-[500] tracking-[-0.01em] text-[var(--text-muted)]">
                Accent color
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => history.undo()}
                  disabled={!history.canUndo}
                  className="p-1.5 rounded-[6px] text-[var(--text-muted)] hover:bg-[var(--surface-2)] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  title="Undo (Cmd/Ctrl+Z)"
                >
                  <Undo2 className="size-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => history.redo()}
                  disabled={!history.canRedo}
                  className="p-1.5 rounded-[6px] text-[var(--text-muted)] hover:bg-[var(--surface-2)] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  title="Redo (Cmd/Ctrl+Shift+Z)"
                >
                  <Redo2 className="size-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRawHex(DEFAULT_COLOR)
                    setMood(DEFAULT_MOOD)
                    setChromaStrength(1)
                    setLightnessBias(0)
                  }}
                  className="p-1.5 rounded-[6px] text-[var(--text-muted)] hover:bg-[var(--surface-2)] transition-colors"
                  title="Reset (Esc)"
                >
                  <RotateCcw className="size-3.5" />
                </button>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={accentHex}
                onChange={(e) => setRawHex(e.target.value)}
                className="h-10 w-10 cursor-pointer rounded-[8px] border border-[var(--border)] bg-transparent p-0"
                aria-label="Pick accent color"
              />
              <Input
                value={rawHex}
                onChange={(e) => setRawHex(e.target.value)}
                spellCheck={false}
                inputMode="text"
                aria-label="Accent hex"
                placeholder="#4f46e5"
                className={cn('flex-1', hasError && 'border-[var(--error)]')}
              />
              {hasError && (
                <div className="text-[11px] text-[var(--error)] whitespace-nowrap">Invalid hex</div>
              )}
            </div>
          </div>

          {/* Mood Selector */}
          <div className="space-y-3">
            <div className="text-[12px] font-[500] tracking-[-0.01em] text-[var(--text-muted)]">
              Mood
            </div>
            <IntentSelector value={mood} onChange={setMood} />
          </div>
        </div>

        {/* Token Recommendations */}
        {recommendedTokens.text && recommendedTokens.background && (
          <div className="rounded-[8px] border border-[var(--border)] bg-[var(--surface-2)] p-4">
            <div className="text-[12px] font-[500] tracking-[-0.01em] mb-3">Recommendations</div>
            <div className="grid grid-cols-3 gap-3 text-[11px]">
              <div>
                <div className="text-[var(--text-muted)] mb-1">Text</div>
                <code className="text-[var(--text)] font-[500]">
                  {recommendedTokens.text?.step}
                </code>
              </div>
              <div>
                <div className="text-[var(--text-muted)] mb-1">Background</div>
                <code className="text-[var(--text)] font-[500]">
                  {recommendedTokens.background?.step}
                </code>
              </div>
              <div>
                <div className="text-[var(--text-muted)] mb-1">Interactive</div>
                <code className="text-[var(--text)] font-[500]">
                  {recommendedTokens.interactive?.step}
                </code>
              </div>
            </div>
          </div>
        )}

        {/* Scale Grid - Compact */}
        <div>
          <div className="text-[12px] font-[500] tracking-[-0.01em] text-[var(--text-muted)] mb-3">
            Scale
          </div>
          <ScaleGrid scale={scale} classifications={classifications} />
        </div>

        {/* Advanced Controls - Collapsible */}
        <CollapsibleSection title="Advanced" defaultOpen={false}>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between gap-3 mb-2">
                <div className="text-[12px] font-[500] tracking-[-0.01em]">Chroma</div>
                <div className="text-[12px] text-[var(--text-muted)]">
                  {chromaStrength.toFixed(2)}
                </div>
              </div>
              <Slider.Root
                value={[chromaStrength]}
                min={0.85}
                max={1.2}
                step={0.01}
                onValueChange={(v) => setChromaStrength(v[0] ?? chromaStrength)}
                className="relative flex h-5 w-full touch-none select-none items-center"
              >
                <Slider.Track className="relative h-1 w-full grow overflow-hidden rounded-full bg-[var(--surface-2)]">
                  <Slider.Range className="absolute h-full bg-[var(--accent)]" />
                </Slider.Track>
                <Slider.Thumb className="block size-4 rounded-full border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-1)]" />
              </Slider.Root>
            </div>

            <div>
              <div className="flex items-center justify-between gap-3 mb-2">
                <div className="text-[12px] font-[500] tracking-[-0.01em]">Lightness</div>
                <div className="text-[12px] text-[var(--text-muted)]">
                  {lightnessBias >= 0 ? '+' : ''}
                  {lightnessBias.toFixed(2)}
                </div>
              </div>
              <Slider.Root
                value={[lightnessBias]}
                min={-0.08}
                max={0.08}
                step={0.01}
                onValueChange={(v) => setLightnessBias(v[0] ?? lightnessBias)}
                className="relative flex h-5 w-full touch-none select-none items-center"
              >
                <Slider.Track className="relative h-1 w-full grow overflow-hidden rounded-full bg-[var(--surface-2)]">
                  <Slider.Range className="absolute h-full bg-[var(--accent)]" />
                </Slider.Track>
                <Slider.Thumb className="block size-4 rounded-full border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-1)]" />
              </Slider.Root>
            </div>
          </div>
        </CollapsibleSection>

        {/* Export - Tabbed */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <div className="text-[12px] font-[500] tracking-[-0.01em] text-[var(--text-muted)]">
              Export
            </div>
          </div>
          <Tabs.Root defaultValue="css" className="space-y-3">
            <Tabs.List className="flex items-center gap-1 border-b border-[var(--border)]">
              <TabsTrigger value="css">CSS</TabsTrigger>
              <TabsTrigger value="json">JSON</TabsTrigger>
              <TabsTrigger value="tailwind">Tailwind</TabsTrigger>
            </Tabs.List>
            <Tabs.Content value="css">
              <ExportBlock value={exports.css} filename="colors.css" />
            </Tabs.Content>
            <Tabs.Content value="json">
              <ExportBlock value={exports.json} filename="colors.json" />
            </Tabs.Content>
            <Tabs.Content value="tailwind">
              <ExportBlock value={exports.tailwind} filename="tailwind.config.ts" />
            </Tabs.Content>
          </Tabs.Root>
        </div>
      </div>
    </div>
  )
}

function TabsTrigger({ value, children }: { value: string; children: React.ReactNode }) {
  return (
    <Tabs.Trigger
      value={value}
      className={cn(
        'px-3 py-2 text-[12px] font-[500] tracking-[-0.01em]',
        'text-[var(--text-muted)] transition-colors duration-[var(--dur-2)]',
        'border-b-2 border-transparent',
        'data-[state=active]:text-[var(--text)] data-[state=active]:border-[var(--accent)]',
      )}
    >
      {children}
    </Tabs.Trigger>
  )
}

function ScaleGrid({
  scale,
  classifications,
}: {
  scale: AccentScale
  classifications: TokenClassification[]
}) {
  const steps = Object.keys(scale)
    .map((s) => Number(s) as AccentStep)
    .sort((a, b) => a - b)

  return (
    <div className="grid grid-cols-6 gap-2">
      {steps.map((step) => {
        const hex = scale[step]
        const classification = classifications.find((c) => c.step === step)
        const isPrimary = step === 600

        return (
          <div
            key={step}
            className={cn(
              'group relative rounded-[8px] border overflow-hidden transition-all',
              isPrimary
                ? 'border-[var(--accent)] border-2'
                : 'border-[var(--border)]',
            )}
            title={classification?.recommendations.join(', ') || ''}
          >
            <div
              className="h-16 w-full"
              style={{ background: hex }}
              aria-label={`accent ${step}`}
            />
            <div className="p-2 bg-[var(--surface)] border-t border-[var(--border)]">
              <div className="flex items-center justify-between gap-1 mb-1">
                <div className="text-[11px] font-[500] tracking-[-0.01em]">
                  {step}
                  {isPrimary && <span className="text-[var(--accent)] ml-1">•</span>}
                </div>
                {classification && (
                  <SafetyBadge
                    safe={classification.uses['text-on-light'] === 'safe'}
                    warning={classification.uses['text-on-light'] === 'warning'}
                  />
                )}
              </div>
              <div className="font-mono text-[9px] text-[var(--text-faint)] truncate">
                {hex}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

function SafetyBadge({ safe, warning }: { safe: boolean; warning: boolean }) {
  if (safe) {
    return (
      <div className="size-1.5 rounded-full bg-[var(--success)]" title="Safe for text" />
    )
  }
  if (warning) {
    return (
      <div className="size-1.5 rounded-full bg-[var(--warning)]" title="Warning: low contrast" />
    )
  }
  return (
    <div className="size-1.5 rounded-full bg-[var(--error)]" title="Unsafe for text" />
  )
}

function ExportBlock({ value, filename }: { value: string; filename: string }) {
  const [copied, setCopied] = React.useState(false)
  React.useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(false), 900)
    return () => clearTimeout(t)
  }, [copied])

  const handleCopy = async () => {
    const success = await copyToClipboard(value)
    if (success) {
      setCopied(true)
    }
  }

  const handleDownload = () => {
    downloadFile(value, filename, filename.endsWith('.json') ? 'application/json' : 'text/plain')
  }

  return (
    <div className="relative rounded-[8px] border border-[var(--border)] bg-[var(--surface)]">
      <div className="absolute top-3 right-3 z-10 flex items-center gap-2">
        <Button size="sm" variant="subtle" onClick={handleDownload} title="Download">
          <Download className="size-3" />
        </Button>
        <Button size="sm" variant="subtle" onClick={handleCopy} title="Copy">
          {copied ? <Check className="size-3" /> : <Copy className="size-3" />}
          {copied ? 'Copied' : 'Copy'}
        </Button>
      </div>
      <textarea
        readOnly
        value={value}
        className="w-full h-[200px] resize-none rounded-[8px] border-0 bg-transparent p-4 font-mono text-[11px] leading-[1.5] text-[var(--text)] outline-none"
      />
    </div>
  )
}

function scaleToCssVars(scale: AccentScale) {
  return {
    '--accent-50': scale[50],
    '--accent-100': scale[100],
    '--accent-200': scale[200],
    '--accent-300': scale[300],
    '--accent-400': scale[400],
    '--accent-500': scale[500],
    '--accent-600': scale[600],
    '--accent-700': scale[700],
    '--accent-800': scale[800],
    '--accent-900': scale[900],
    '--accent-950': scale[950],
  } as const
}

function toCssExport(scale: AccentScale, accentContrast: string) {
  const lines = [
    ':root {',
    `  --accent: ${scale[600]};`,
    `  --accent-contrast: ${accentContrast};`,
    ...Object.entries(scaleToCssVars(scale)).map(([k, v]) => `  ${k}: ${v};`),
    '}',
  ]
  return lines.join('\n')
}

function toJsonExport(
  scale: AccentScale,
  accentContrast: string,
  classifications: TokenClassification[],
) {
  const json = {
    color: {
      accent: {
        ...scale,
        DEFAULT: scale[600],
        contrast: accentContrast,
      },
    },
    classifications: classifications.reduce(
      (acc, c) => {
        acc[c.step] = {
          uses: c.uses,
          recommendations: c.recommendations,
          contrastRatios: c.contrastRatios,
        }
        return acc
      },
      {} as Record<number, any>,
    ),
  }
  return JSON.stringify(json, null, 2)
}

function toTailwindExport(scale: AccentScale) {
  const lines = [
    `// tailwind.config.ts`,
    `export default {`,
    `  theme: {`,
    `    extend: {`,
    `      colors: {`,
    `        accent: {`,
    ...Object.keys(scale)
      .map((k) => Number(k))
      .sort((a, b) => a - b)
      .map((k) => `          ${k}: 'var(--accent-${k})',`),
    `          DEFAULT: 'var(--accent)',`,
    `        },`,
    `      },`,
    `    },`,
    `  },`,
    `}`,
  ]
  return lines.join('\n')
}

