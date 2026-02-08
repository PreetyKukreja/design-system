import { hexToOkLch, okLchToHex } from './oklab'

export type AccentStep =
  | 50
  | 100
  | 200
  | 300
  | 400
  | 500
  | 600
  | 700
  | 800
  | 900
  | 950

export type AccentScale = Record<AccentStep, string>

const STEPS: AccentStep[] = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]

const DEFAULT_L: Record<AccentStep, number> = {
  50: 0.97,
  100: 0.94,
  200: 0.89,
  300: 0.83,
  400: 0.76,
  500: 0.67,
  600: 0.58,
  700: 0.49,
  800: 0.4,
  900: 0.32,
  950: 0.24,
}

function clamp01(x: number) {
  return Math.max(0, Math.min(1, x))
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}

function smootherstep(t: number) {
  const x = clamp01(t)
  return x * x * x * (x * (x * 6 - 15) + 10)
}

export function generateAccentScale(
  baseHex: string,
  opts?: {
    /** 0.85–1.2: higher = richer mid tones, still restrained at extremes */
    chromaStrength?: number
    /** -0.08–0.08: nudges overall lightness of the scale */
    lightnessBias?: number
  },
): AccentScale {
  const base = hexToOkLch(baseHex)
  const chromaStrength = opts?.chromaStrength ?? 1
  const lightnessBias = opts?.lightnessBias ?? 0

  // Normalize the scale so step 600 roughly matches the input accent lightness.
  const deltaL = base.L - DEFAULT_L[600] + lightnessBias

  const scale = {} as AccentScale

  for (let i = 0; i < STEPS.length; i++) {
    const step = STEPS[i]
    const t = i / (STEPS.length - 1) // 0 → lightest, 1 → darkest

    const L = clamp01(DEFAULT_L[step] + deltaL)

    // Bell-curve chroma: calmer at extremes, richest around the mid.
    const center = 0.55
    const dist = Math.abs(t - center) / center
    const bell = clamp01(1 - dist * dist) // quadratic falloff
    const bellEased = lerp(0.22, 1, smootherstep(bell))

    // Keep very light colors from getting candy-ish.
    const lightDampen = t < 0.25 ? lerp(0.72, 1, t / 0.25) : 1
    const darkDampen = t > 0.78 ? lerp(1, 0.82, (t - 0.78) / 0.22) : 1

    const C = base.C * bellEased * chromaStrength * lightDampen * darkDampen

    scale[step] = okLchToHex({ L, C, h: base.h })
  }

  // Ensure the author-chosen accent maps to a predictable slot.
  scale[600] = baseHex
  return scale
}



