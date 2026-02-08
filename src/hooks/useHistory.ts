import * as React from 'react'

export interface HistoryState {
  accentColor: string
  mood: string
  chromaStrength: number
  lightnessBias: number
}

/**
 * History management hook for undo/redo functionality
 */
export function useHistory<T extends HistoryState>(initialState: T) {
  const [history, setHistory] = React.useState<T[]>([initialState])
  const [currentIndex, setCurrentIndex] = React.useState(0)

  const current = history[currentIndex]
  const canUndo = currentIndex > 0
  const canRedo = currentIndex < history.length - 1

  const push = React.useCallback((state: T) => {
    setHistory((prev) => {
      // Remove any states after current index (when undoing then making new change)
      const newHistory = prev.slice(0, currentIndex + 1)
      newHistory.push(state)
      // Limit history to 50 states
      if (newHistory.length > 50) {
        newHistory.shift()
        return newHistory
      }
      return newHistory
    })
    setCurrentIndex((prev) => Math.min(prev + 1, 49))
  }, [currentIndex])

  const undo = React.useCallback(() => {
    if (canUndo) {
      setCurrentIndex((prev) => prev - 1)
    }
  }, [canUndo])

  const redo = React.useCallback(() => {
    if (canRedo) {
      setCurrentIndex((prev) => prev + 1)
    }
  }, [canRedo])

  const reset = React.useCallback((state: T) => {
    setHistory([state])
    setCurrentIndex(0)
  }, [])

  return {
    current,
    push,
    undo,
    redo,
    reset,
    canUndo,
    canRedo,
  }
}

