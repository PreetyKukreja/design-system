/**
 * Intent/Mood-based color system intelligence
 * 
 * This system adjusts chroma, lightness, and contrast targets based on
 * the desired emotional tone of the design system.
 */

export type IntentMood = 'calm' | 'energetic' | 'minimal' | 'bold'

export interface MoodConfig {
  /** Chroma strength multiplier (0.85-1.2) */
  chromaStrength: number
  /** Lightness bias adjustment (-0.08 to 0.08) */
  lightnessBias: number
  /** Description of the mood's characteristics */
  description: string
  /** Use case guidance */
  useCase: string
}

export const MOOD_CONFIGS: Record<IntentMood, MoodConfig> = {
  calm: {
    chromaStrength: 0.88,
    lightnessBias: 0.04,
    description: 'Lower saturation, higher lightness, softer contrast. Creates a peaceful, approachable feeling.',
    useCase: 'Ideal for healthcare, education, and wellness applications where comfort and clarity matter most.',
  },
  energetic: {
    chromaStrength: 1.15,
    lightnessBias: -0.02,
    description: 'Higher saturation, stronger contrast. Creates excitement and draws attention.',
    useCase: 'Perfect for marketing sites, gaming interfaces, and creative tools that need to feel dynamic.',
  },
  minimal: {
    chromaStrength: 0.85,
    lightnessBias: 0.06,
    description: 'Very low saturation, strict contrast. Creates a clean, professional, distraction-free environment.',
    useCase: 'Best for productivity tools, dashboards, and enterprise software where focus is paramount.',
  },
  bold: {
    chromaStrength: 1.2,
    lightnessBias: -0.06,
    description: 'Deep colors, dramatic contrast. Creates strong visual impact and confidence.',
    useCase: 'Great for brand-forward applications, portfolios, and products that need to make a statement.',
  },
}

/**
 * Get mood configuration
 */
export function getMoodConfig(mood: IntentMood): MoodConfig {
  return MOOD_CONFIGS[mood]
}

/**
 * Get recommended token usage based on mood
 */
export function getTokenRecommendations(mood: IntentMood) {
  const base = {
    text: 'Use accent-700 to accent-900 for text on light backgrounds. Use accent-50 to accent-200 for text on dark backgrounds.',
    backgrounds: 'Use accent-50 to accent-200 for subtle backgrounds and surfaces. Avoid using accent colors for large areas.',
    surfaces: 'Use accent-100 to accent-300 for interactive surfaces like hover states and selections.',
    primaryActions: 'Use accent-600 for primary buttons and links. This provides the best balance of visibility and restraint.',
  }

  const moodSpecific: Record<IntentMood, Partial<typeof base>> = {
    calm: {
      primaryActions: 'Use accent-500 to accent-600 for primary actions. Softer tones feel more approachable.',
      backgrounds: 'Use accent-50 to accent-100 for backgrounds. Keep them very subtle.',
    },
    energetic: {
      primaryActions: 'Use accent-600 to accent-700 for primary actions. Stronger colors create more impact.',
      surfaces: 'Use accent-200 to accent-400 for interactive surfaces. More vibrant feedback.',
    },
    minimal: {
      primaryActions: 'Use accent-600 for primary actions. Keep it restrained and professional.',
      backgrounds: 'Avoid using accent colors for backgrounds. Keep the palette neutral.',
    },
    bold: {
      primaryActions: 'Use accent-700 to accent-800 for primary actions. Deep colors create confidence.',
      surfaces: 'Use accent-300 to accent-500 for interactive surfaces. Strong visual feedback.',
    },
  }

  return { ...base, ...moodSpecific[mood] }
}

