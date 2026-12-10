import { createContext, useContext, useState, useCallback, useMemo } from 'react'
import { getFocusMode, saveFocusMode } from '../utils/storage'

const FocusModeContext = createContext(null)

export function FocusModeProvider({ children }) {
  const [mode, setModeState] = useState(() => getFocusMode())

  const setMode = useCallback((nextMode) => {
    const normalized = nextMode === 'serious' ? 'serious' : 'fun'
    setModeState(normalized)
    saveFocusMode(normalized)
  }, [])

  const toggleMode = useCallback(() => {
    setModeState(prev => {
      const next = prev === 'fun' ? 'serious' : 'fun'
      saveFocusMode(next)
      return next
    })
  }, [])

  const value = useMemo(() => ({
    mode,
    isFun: mode === 'fun',
    isSerious: mode === 'serious',
    setMode,
    toggleMode,
  }), [mode, setMode, toggleMode])

  return (
    <FocusModeContext.Provider value={value}>
      {children}
    </FocusModeContext.Provider>
  )
}

export function useFocusMode() {
  const ctx = useContext(FocusModeContext)
  if (!ctx) {
    throw new Error('useFocusMode must be used within FocusModeProvider')
  }
  return ctx
}
