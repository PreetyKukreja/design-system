import * as React from 'react'
import { useLocalStorageState } from './useLocalStorage'

export type ThemeMode = 'light' | 'dark' | 'system'

function getSystemPrefersDark() {
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false
}

export function useThemeMode() {
  const [mode, setMode] = useLocalStorageState<ThemeMode>('dsgen.themeMode', 'system')

  React.useEffect(() => {
    const root = document.documentElement
    const apply = () => {
      const resolvedDark = mode === 'dark' || (mode === 'system' && getSystemPrefersDark())
      root.classList.toggle('dark', resolvedDark)
    }

    apply()
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)')
    if (!mq) return
    mq.addEventListener?.('change', apply)
    return () => mq.removeEventListener?.('change', apply)
  }, [mode])

  return { mode, setMode }
}



