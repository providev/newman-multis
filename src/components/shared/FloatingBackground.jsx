import { useMemo } from 'react'
import { useFocusMode } from '../../context/FocusModeContext'

const SYMBOLS = ['×', '★', '2×5', '7×8', '✨', '3×4', '9×9', '⚡']

export default function FloatingBackground({ variant = 'hero' }) {
  const { isSerious } = useFocusMode()

  const items = useMemo(() => {
    return SYMBOLS.map((sym, i) => ({
      sym,
      left: `${8 + ((i * 12) % 84)}%`,
      top: `${10 + ((i * 17) % 78)}%`,
      duration: `${4 + (i % 4) * 1.4}s`,
      delay: `${(i % 5) * 0.6}s`,
      size: i % 2 === 0 ? 'text-xl sm:text-3xl' : 'text-lg sm:text-2xl',
    }))
  }, [])

  if (isSerious) {
    return null
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div
        className={`absolute -top-24 -left-24 w-72 h-72 rounded-full blur-3xl ${
          variant === 'light' ? 'bg-indigo-200/50' : 'bg-fuchsia-500/20'
        }`}
      />
      <div
        className={`absolute -bottom-24 -right-24 w-80 h-80 rounded-full blur-3xl ${
          variant === 'light' ? 'bg-amber-200/45' : 'bg-cyan-400/20'
        }`}
      />
      {items.map((item, idx) => (
        <span
          key={idx}
          className={`absolute font-fun font-bold select-none animate-float ${item.size} ${
            variant === 'light' ? 'text-indigo-400/20' : 'text-white/10'
          }`}
          style={{
            left: item.left,
            top: item.top,
            animationDuration: item.duration,
            animationDelay: item.delay,
          }}
        >
          {item.sym}
        </span>
      ))}
    </div>
  )
}
