import { useFocusMode } from '../../context/FocusModeContext'

export default function ModeSwitch({ compact = false, tone = 'dark' }) {
  const { isFun, setMode } = useFocusMode()

  const containerCls = tone === 'light'
    ? 'bg-slate-200/80 border border-slate-300/80'
    : 'bg-white/15 backdrop-blur-md border border-white/20'

  const inactiveCls = tone === 'light'
    ? 'text-slate-600 hover:text-slate-900'
    : 'text-white/80 hover:text-white'

  return (
    <div
      role="group"
      aria-label="Modo de estudio"
      className={`inline-flex items-center p-0.5 rounded-full ${containerCls}`}
    >
      <button
        type="button"
        onClick={() => setMode('fun')}
        aria-pressed={isFun}
        className={`flex items-center gap-1 rounded-full font-bold transition-all ${
          compact ? 'px-2 py-1 text-[11px] sm:text-xs' : 'px-2.5 sm:px-3 py-1 text-xs sm:text-sm'
        } ${
          isFun
            ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-sm'
            : inactiveCls
        }`}
      >
        <span>🎉</span>
        <span>Fun</span>
      </button>
      <button
        type="button"
        onClick={() => setMode('serious')}
        aria-pressed={!isFun}
        className={`flex items-center gap-1 rounded-full font-bold transition-all ${
          compact ? 'px-2 py-1 text-[11px] sm:text-xs' : 'px-2.5 sm:px-3 py-1 text-xs sm:text-sm'
        } ${
          !isFun
            ? 'bg-slate-800 text-white shadow-sm'
            : inactiveCls
        }`}
      >
        <span>🎯</span>
        <span>Serio</span>
      </button>
    </div>
  )
}
