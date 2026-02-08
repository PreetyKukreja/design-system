import { hexToRgb, rgbToHex, type Rgb } from './hex'

type LinearRgb = { r: number; g: number; b: number }
export type OkLch = { L: number; C: number; h: number }

function srgbToLinear(u8: number) {
  const x = u8 / 255
  return x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4)
}

function linearToSrgb(x: number) {
  const v = x <= 0.0031308 ? 12.92 * x : 1.055 * Math.pow(x, 1 / 2.4) - 0.055
  return v * 255
}

function rgbToLinear(rgb: Rgb): LinearRgb {
  return {
    r: srgbToLinear(rgb.r),
    g: srgbToLinear(rgb.g),
    b: srgbToLinear(rgb.b),
  }
}

function linearToRgb(lin: LinearRgb): Rgb {
  return {
    r: linearToSrgb(lin.r),
    g: linearToSrgb(lin.g),
    b: linearToSrgb(lin.b),
  }
}

// https://bottosson.github.io/posts/oklab/
function linearRgbToOklab(lin: LinearRgb) {
  const l = 0.4122214708 * lin.r + 0.5363325363 * lin.g + 0.0514459929 * lin.b
  const m = 0.2119034982 * lin.r + 0.6806995451 * lin.g + 0.1073969566 * lin.b
  const s = 0.0883024619 * lin.r + 0.2817188376 * lin.g + 0.6299787005 * lin.b

  const l_ = Math.cbrt(l)
  const m_ = Math.cbrt(m)
  const s_ = Math.cbrt(s)

  return {
    L: 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_,
    a: 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_,
    b: 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_,
  }
}

function oklabToLinearRgb(ok: { L: number; a: number; b: number }): LinearRgb {
  const l_ = ok.L + 0.3963377774 * ok.a + 0.2158037573 * ok.b
  const m_ = ok.L - 0.1055613458 * ok.a - 0.0638541728 * ok.b
  const s_ = ok.L - 0.0894841775 * ok.a - 1.291485548 * ok.b

  const l = l_ * l_ * l_
  const m = m_ * m_ * m_
  const s = s_ * s_ * s_

  return {
    r: 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    g: -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    b: -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  }
}

export function hexToOkLch(hex: string): OkLch {
  const ok = linearRgbToOklab(rgbToLinear(hexToRgb(hex)))
  const C = Math.sqrt(ok.a * ok.a + ok.b * ok.b)
  const h = (Math.atan2(ok.b, ok.a) * 180) / Math.PI
  return { L: ok.L, C, h: (h + 360) % 360 }
}

function inGamut(lin: LinearRgb) {
  return lin.r >= 0 && lin.r <= 1 && lin.g >= 0 && lin.g <= 1 && lin.b >= 0 && lin.b <= 1
}

export function okLchToHex(lch: OkLch) {
  let C = lch.C
  for (let i = 0; i < 40; i++) {
    const a = C * Math.cos((lch.h * Math.PI) / 180)
    const b = C * Math.sin((lch.h * Math.PI) / 180)
    const lin = oklabToLinearRgb({ L: lch.L, a, b })
    if (inGamut(lin)) return rgbToHex(linearToRgb(lin))
    C *= 0.97
  }
  const a = 0 * Math.cos((lch.h * Math.PI) / 180)
  const b = 0 * Math.sin((lch.h * Math.PI) / 180)
  return rgbToHex(linearToRgb(oklabToLinearRgb({ L: lch.L, a, b })))
}



