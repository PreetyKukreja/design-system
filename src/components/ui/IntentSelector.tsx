import { type IntentMood } from '../../system/intent/moodSystem'
import { cn } from '../../lib/cn'

export function IntentSelector({
  value,
  onChange,
}: {
  value: IntentMood
  onChange: (mood: IntentMood) => void
}) {
  const moods: IntentMood[] = ['calm', 'energetic', 'minimal', 'bold']

  return (
    <div className="flex items-center gap-2">
      {moods.map((mood) => {
        const isActive = value === mood
        return (
          <button
            key={mood}
            type="button"
            onClick={() => onChange(mood)}
            className={cn(
              'px-3 py-1.5 rounded-[6px] text-[12px] font-[500] tracking-[-0.01em] transition-colors',
              'duration-[var(--dur-2)]',
              isActive
                ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                : 'bg-[var(--surface-2)] text-[var(--text-muted)] hover:text-[var(--text)]',
            )}
          >
            {mood.charAt(0).toUpperCase() + mood.slice(1)}
          </button>
        )
      })}
    </div>
  )
}
