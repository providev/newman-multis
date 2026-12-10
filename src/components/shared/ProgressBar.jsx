import { useFocusMode } from '../../context/FocusModeContext'

export default function ProgressBar({ current, max, mode = 'countdown' }) {
  const { isFun } = useFocusMode()

  if (mode === 'ratio') {
    const pct = max > 0 ? Math.max(0, Math.min(100, (current / max) * 100)) : 0
    const isLow = pct <= 25
    return (
      <div className={`w-full max-w-xs sm:max-w-sm h-2.5 sm:h-3 rounded-full overflow-hidden ${isFun ? 'bg-indigo-100' : 'bg-slate-200'}`}>
        <div
          className={`h-full rounded-full transition-all duration-500 ${
            isLow ? 'bg-rose-500' : isFun ? 'bg-gradient-to-r from-amber-400 to-orange-500' : 'bg-slate-700'
          }`}
          style={{ width: `${pct}%` }}
        />
      </div>
    )
  }

  const isLow = current <= 3
  return (
    <div className={`w-full max-w-[220px] sm:max-w-xs h-2.5 sm:h-3 rounded-full mt-2 sm:mt-4 overflow-hidden ${isFun ? 'bg-indigo-100' : 'bg-slate-200'}`}>
      <div
        className={`h-full w-full rounded-full ${
          isLow
            ? 'bg-rose-500'
            : isFun
              ? 'bg-gradient-to-r from-amber-400 to-orange-500'
              : 'bg-indigo-600'
        }`}
        style={{
          transformOrigin: 'left center',
          animation: `progress-shrink ${max}s linear forwards`,
        }}
      />
    </div>
  )
}
