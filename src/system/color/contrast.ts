import { hexToRgb } from './hex'

function srgbToLinear01(x: number) {
  const v = x / 255
  return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)
}

// WCAG 2.x contrast ratio
export function contrastRatio(foregroundHex: string, backgroundHex: string) {
  const fg = hexToRgb(foregroundHex)
  const bg = hexToRgb(backgroundHex)

  const L1 = relativeLuminance(fg)
  const L2 = relativeLuminance(bg)
  const lighter = Math.max(L1, L2)
  const darker = Math.min(L1, L2)
  return (lighter + 0.05) / (darker + 0.05)
}

export function relativeLuminance(rgb: { r: number; g: number; b: number }) {
  const r = srgbToLinear01(rgb.r)
  const g = srgbToLinear01(rgb.g)
  const b = srgbToLinear01(rgb.b)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function bestTextOn(bgHex: string, options: string[]) {
  let best = options[0]
  let bestRatio = -Infinity
  for (const c of options) {
    const r = contrastRatio(c, bgHex)
    if (r > bestRatio) {
      bestRatio = r
      best = c
    }
  }
  return { color: best, ratio: bestRatio }
}



