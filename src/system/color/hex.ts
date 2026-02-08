export type Rgb = { r: number; g: number; b: number }

export function normalizeHex(input: string) {
  const v = input.trim().toLowerCase()
  if (/^#[0-9a-f]{6}$/.test(v)) return v
  if (/^#[0-9a-f]{3}$/.test(v)) {
    const r = v[1]
    const g = v[2]
    const b = v[3]
    return `#${r}${r}${g}${g}${b}${b}`
  }
  return null
}

export function hexToRgb(hex: string): Rgb {
  const v = normalizeHex(hex)
  if (!v) throw new Error(`Invalid hex: "${hex}"`)
  return {
    r: parseInt(v.slice(1, 3), 16),
    g: parseInt(v.slice(3, 5), 16),
    b: parseInt(v.slice(5, 7), 16),
  }
}

function clamp255(x: number) {
  return Math.max(0, Math.min(255, Math.round(x)))
}

export function rgbToHex(rgb: Rgb) {
  const r = clamp255(rgb.r).toString(16).padStart(2, '0')
  const g = clamp255(rgb.g).toString(16).padStart(2, '0')
  const b = clamp255(rgb.b).toString(16).padStart(2, '0')
  return `#${r}${g}${b}`
}



