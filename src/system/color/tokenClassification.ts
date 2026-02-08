import { contrastRatio } from './contrast'
import type { AccentScale, AccentStep } from './generateAccentScale'

export type TokenUseCase = 'text-on-light' | 'text-on-dark' | 'background' | 'interactive' | 'border'

export type TokenSafety = 'safe' | 'warning' | 'unsafe'

export interface TokenClassification {
  step: AccentStep
  hex: string
  uses: {
    'text-on-light': TokenSafety
    'text-on-dark': TokenSafety
    background: TokenSafety
    interactive: TokenSafety
    border: TokenSafety
  }
  contrastRatios: {
    onWhite: number
    onBlack: number
    onSurface: number
  }
  recommendations: string[]
}

const WHITE = '#ffffff'
const BLACK = '#0a0a0a'
const LIGHT_SURFACE = '#fafafa'
const DARK_SURFACE = '#141414'

// WCAG thresholds
const TEXT_AA = 4.5
const UI_AA = 3.0
const LARGE_TEXT_AA = 3.0

/**
 * Classify a single token's safety for different use cases
 */
export function classifyToken(
  step: AccentStep,
  hex: string,
  lightSurface: string = LIGHT_SURFACE,
  darkSurface: string = DARK_SURFACE,
): TokenClassification {
  const onWhite = contrastRatio(hex, WHITE)
  const onBlack = contrastRatio(hex, BLACK)
  const onLightSurface = contrastRatio(hex, lightSurface)
  const onDarkSurface = contrastRatio(hex, darkSurface)

  // Determine if token is light or dark
  const isLight = onWhite < onBlack

  // Classify each use case
  const textOnLight: TokenSafety =
    onWhite >= TEXT_AA ? 'safe' : onWhite >= LARGE_TEXT_AA ? 'warning' : 'unsafe'

  const textOnDark: TokenSafety =
    onBlack >= TEXT_AA ? 'safe' : onBlack >= LARGE_TEXT_AA ? 'warning' : 'unsafe'

  const background: TokenSafety = isLight
    ? onWhite >= TEXT_AA
      ? 'safe'
      : onWhite >= UI_AA
        ? 'warning'
        : 'unsafe'
    : onBlack >= TEXT_AA
      ? 'safe'
      : onBlack >= UI_AA
        ? 'warning'
        : 'unsafe'

  const interactive: TokenSafety = isLight
    ? onWhite >= UI_AA
      ? 'safe'
      : 'unsafe'
    : onBlack >= UI_AA
      ? 'safe'
      : 'unsafe'

  const border: TokenSafety = onLightSurface >= UI_AA || onDarkSurface >= UI_AA ? 'safe' : 'warning'

  // Generate recommendations
  const recommendations: string[] = []
  if (textOnLight === 'safe') {
    recommendations.push('Text on light backgrounds')
  }
  if (textOnDark === 'safe') {
    recommendations.push('Text on dark backgrounds')
  }
  if (background === 'safe') {
    recommendations.push('Background surfaces')
  }
  if (interactive === 'safe') {
    recommendations.push('Interactive elements')
  }
  if (border === 'safe') {
    recommendations.push('Borders and dividers')
  }

  return {
    step,
    hex,
    uses: {
      'text-on-light': textOnLight,
      'text-on-dark': textOnDark,
      background,
      interactive,
      border,
    },
    contrastRatios: {
      onWhite,
      onBlack,
      onSurface: isLight ? onLightSurface : onDarkSurface,
    },
    recommendations,
  }
}

/**
 * Classify all tokens in a scale
 */
export function classifyScale(
  scale: AccentScale,
  lightSurface: string = LIGHT_SURFACE,
  darkSurface: string = DARK_SURFACE,
): TokenClassification[] {
  return Object.entries(scale).map(([step, hex]) =>
    classifyToken(Number(step) as AccentStep, hex, lightSurface, darkSurface),
  )
}

/**
 * Get safe tokens for a specific use case
 */
export function getSafeTokens(
  classifications: TokenClassification[],
  useCase: TokenUseCase,
): TokenClassification[] {
  return classifications.filter((c) => c.uses[useCase] === 'safe')
}

/**
 * Get recommended token for a use case
 */
export function getRecommendedToken(
  classifications: TokenClassification[],
  useCase: TokenUseCase,
): TokenClassification | null {
  const safe = getSafeTokens(classifications, useCase)
  if (safe.length === 0) return null

  // For text, prefer mid-range tokens (600-700)
  // For backgrounds, prefer light tokens (50-200)
  // For interactive, prefer mid-range (500-600)
  if (useCase === 'text-on-light' || useCase === 'text-on-dark') {
    return safe.find((t) => t.step >= 600 && t.step <= 800) || safe[Math.floor(safe.length / 2)]
  }
  if (useCase === 'background') {
    return safe.find((t) => t.step >= 50 && t.step <= 200) || safe[0]
  }
  if (useCase === 'interactive') {
    return safe.find((t) => t.step >= 500 && t.step <= 700) || safe[Math.floor(safe.length / 2)]
  }
  return safe[0]
}

