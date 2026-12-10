import { useMemo } from 'react'
import { useFocusMode } from '../../context/FocusModeContext'

const COLORS = ['#fbbf24', '#34d399', '#38bdf8', '#f472b6', '#a78bfa', '#fb7185', '#facc15']

export default function ConfettiBurst({ count = 18, triggerKey = 0, spread = 110 }) {
  const { isSerious } = useFocusMode()

  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.45
      const dist = spread * (0.45 + Math.random() * 0.65)
      return {
        tx: Math.round(Math.cos(angle) * dist),
        ty: Math.round(Math.sin(angle) * dist - 18),
        rot: Math.round(-220 + Math.random() * 440),
        color: COLORS[i % COLORS.length],
        size: 6 + (i % 4) * 2,
        isRect: i % 3 === 0,
        delay: (i % 5) * 25,
      }
    })
  }, [count, triggerKey, spread])

  if (isSerious) return null

  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden z-30">
      {particles.map((p, idx) => (
        <span
          key={`${triggerKey}-${idx}`}
          style={{
            position: 'absolute',
            width: p.isRect ? p.size * 1.4 : p.size,
            height: p.size,
            borderRadius: p.isRect ? '3px' : '9999px',
            backgroundColor: p.color,
            animation: `confetti-burst 750ms cubic-bezier(0.16, 1, 0.3, 1) ${p.delay}ms forwards`,
            '--tx': `${p.tx}px`,
            '--ty': `${p.ty}px`,
            '--rot': `${p.rot}deg`,
          }}
        />
      ))}
    </div>
  )
}
