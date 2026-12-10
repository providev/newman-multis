import { getStageById, stages } from '../../stages'
import { useFocusMode } from '../../context/FocusModeContext'
import ModeSwitch from '../shared/ModeSwitch'

const ALL_TABLES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

export default function GameSetup({ stageId, stageState, selectedTables, onTableChange, onStart, onBack }) {
  const { isFun } = useFocusMode()
  const stage = getStageById(stageId)
  const stageIdx = stages.findIndex(s => s.id === stageId)

  const toggleTable = (num) => {
    const next = selectedTables.includes(num)
      ? selectedTables.filter(n => n !== num)
      : [...selectedTables, num]
    onTableChange(next)
  }

  if (!stage) return null

  const theme = stage.theme || {
    worldName: 'Aventura',
    tagline: '',
    from: '#4f46e5',
    to: '#6366f1',
    accent: '#818cf8',
    dark: '#1e1b4b',
  }

  const timeLabel = stage.timeConstraint
    ? stage.timeConstraint.type === 'total'
      ? `Menos de ${stage.timeConstraint.seconds}s`
      : `Máx. ${stage.timeConstraint.seconds}s/preg`
    : 'Sin tiempo'

  const modeLabel = stage.gameMode === 'test' ? '📝 Tipo test' : '⌨️ Teclado'
  const thresholds = stage.starThresholds || [stage.requiredCorrect, stage.numQuestions - 1, stage.numQuestions]
  const prevStars = stageState?.stars || 0
  const prevBest = stageState?.bestScore || 0

  return (
    <div
      className={`h-full w-full flex flex-col relative overflow-hidden ${isFun ? 'text-white' : 'bg-slate-50 text-slate-900'}`}
      style={
        isFun
          ? { background: `linear-gradient(160deg, ${theme.from} 0%, ${theme.dark} 100%)` }
          : undefined
      }
    >
      {/* Decorative biome glow orbs */}
      {isFun && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div
            className="absolute -top-20 -right-20 w-72 h-72 rounded-full blur-3xl opacity-35"
            style={{ backgroundColor: theme.accent }}
          />
          <div
            className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full blur-3xl opacity-25"
            style={{ backgroundColor: theme.to }}
          />
        </div>
      )}

      <header className={`relative z-10 px-3 sm:px-6 py-2.5 sm:py-3.5 shrink-0 ${isFun ? '' : 'bg-white border-b border-slate-200'}`}>
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBack}
            aria-label="Volver al mapa"
            className={`p-2 rounded-xl transition-colors ${
              isFun ? 'bg-white/15 hover:bg-white/25 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M19 12H5" /><polyline points="12 19 5 12 12 5" />
            </svg>
          </button>
          <ModeSwitch compact tone={isFun ? 'dark' : 'light'} />
        </div>
      </header>

      <div className="relative z-10 flex-1 min-h-0 overflow-y-auto px-4 sm:px-6 py-3 sm:py-5">
        <div className="max-w-2xl mx-auto flex flex-col gap-4">
          {/* Briefing Card */}
          <div
            className={`rounded-3xl p-5 sm:p-6 border text-center relative overflow-hidden ${
              isFun ? 'bg-slate-950/35 backdrop-blur-md border-white/20 shadow-2xl' : 'bg-white border-slate-200 shadow-sm'
            }`}
          >
            {isFun && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-[11px] font-black uppercase tracking-wider mb-3">
                <span>MUNDO {stageIdx + 1}</span>
                <span>·</span>
                <span>{theme.worldName}</span>
              </div>
            )}

            <div className="flex justify-center mb-2">
              <div
                className={`w-20 h-20 sm:w-24 sm:h-24 rounded-3xl flex items-center justify-center text-4xl sm:text-5xl shadow-lg ${
                  isFun ? 'border-2 border-white/30' : 'bg-slate-100 border border-slate-200'
                }`}
                style={isFun ? { background: `linear-gradient(145deg, ${theme.to}, ${theme.from})` } : undefined}
              >
                {stage.icon}
              </div>
            </div>

            <h2 className={`text-2xl sm:text-4xl font-black ${isFun ? 'font-fun' : ''}`}>
              {stage.name}
            </h2>
            {isFun && theme.tagline && (
              <p className="text-xs sm:text-sm text-white/80 font-semibold mt-1">{theme.tagline}</p>
            )}

            <div className="flex flex-wrap justify-center gap-2 mt-3.5">
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                isFun ? 'bg-white/15 border border-white/15' : 'bg-slate-100 text-slate-700'
              }`}>
                {modeLabel}
              </span>
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                isFun ? 'bg-white/15 border border-white/15' : 'bg-slate-100 text-slate-700'
              }`}>
                🎯 Mínimo {stage.requiredCorrect}/{stage.numQuestions}
              </span>
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                isFun ? 'bg-white/15 border border-white/15' : 'bg-slate-100 text-slate-700'
              }`}>
                ⏱ {timeLabel}
              </span>
            </div>

            {/* 3-Star Target Showcase */}
            <div className={`mt-4 pt-3.5 border-t grid grid-cols-3 gap-2 ${
              isFun ? 'border-white/15' : 'border-slate-100'
            }`}>
              {[1, 2, 3].map((starCount, idx) => {
                const achieved = prevStars >= starCount
                return (
                  <div
                    key={starCount}
                    className={`rounded-2xl py-2 px-1 flex flex-col items-center ${
                      achieved
                        ? isFun
                          ? 'bg-amber-400/20 border border-amber-300/40'
                          : 'bg-amber-50 border border-amber-200'
                        : isFun
                          ? 'bg-white/5 border border-white/10'
                          : 'bg-slate-50 border border-slate-200'
                    }`}
                  >
                    <span className="text-xs sm:text-sm">{'⭐'.repeat(starCount)}</span>
                    <span className={`text-xs font-black mt-0.5 ${
                      achieved
                        ? isFun ? 'text-amber-200' : 'text-amber-800'
                        : isFun ? 'text-white/85' : 'text-slate-700'
                    }`}>
                      {thresholds[idx]}/{stage.numQuestions}
                    </span>
                  </div>
                )
              })}
            </div>

            {prevBest > 0 && (
              <div className={`mt-3 text-xs font-bold ${isFun ? 'text-amber-200' : 'text-slate-500'}`}>
                Tu récord en este reto: {prevBest}/{stage.numQuestions} ({prevStars}⭐)
              </div>
            )}
          </div>

          {/* Tables Picker */}
          <div className={`rounded-3xl p-4 sm:p-5 border ${
            isFun ? 'bg-slate-950/35 backdrop-blur-md border-white/20' : 'bg-white border-slate-200 shadow-sm'
          }`}>
            <div className="flex items-center justify-between gap-2 flex-wrap mb-3">
              <span className={`text-xs sm:text-sm font-extrabold ${isFun ? 'text-white/90' : 'text-slate-800'}`}>
                Elige las tablas para este reto:
              </span>
              <div className="flex gap-1">
                <button type="button" onClick={() => onTableChange(ALL_TABLES)}
                  className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${isFun ? 'bg-white/15 text-white hover:bg-white/25' : 'bg-indigo-50 text-indigo-700'}`}>Todas</button>
                <button type="button" onClick={() => onTableChange([1, 2, 3, 4, 5])}
                  className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${isFun ? 'bg-white/15 text-white hover:bg-white/25' : 'bg-slate-100 text-slate-600'}`}>1–5</button>
                <button type="button" onClick={() => onTableChange([6, 7, 8, 9])}
                  className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${isFun ? 'bg-white/15 text-white hover:bg-white/25' : 'bg-slate-100 text-slate-600'}`}>6–9</button>
                <button type="button" onClick={() => onTableChange([])}
                  className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${isFun ? 'bg-white/10 text-white/75 hover:bg-white/20' : 'bg-slate-100 text-slate-500'}`}>Limpiar</button>
              </div>
            </div>

            <div className="grid grid-cols-5 gap-2">
              {ALL_TABLES.map(num => {
                const active = selectedTables.includes(num)
                return (
                  <button
                    key={num}
                    type="button"
                    onClick={() => toggleTable(num)}
                    className={`h-10 sm:h-11 rounded-xl font-black text-sm sm:text-base transition-all ${
                      active
                        ? isFun
                          ? 'bg-amber-400 text-slate-900 border-b-4 border-amber-600 shadow-sm'
                          : 'bg-slate-900 text-white shadow-sm'
                        : isFun
                          ? 'bg-white/10 text-white/80 border border-white/20 hover:bg-white/15'
                          : 'bg-slate-50 text-slate-500 border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {num}
                  </button>
                )
              })}
            </div>

            {selectedTables.length === 0 && (
              <p className={`text-xs mt-2 text-center font-bold ${isFun ? 'text-amber-300' : 'text-rose-600'}`}>
                Selecciona al menos una tabla para empezar
              </p>
            )}
          </div>
        </div>
      </div>

      <footer className="relative z-10 px-4 py-3 sm:p-5 shrink-0">
        <div className="max-w-2xl mx-auto">
          <button
            type="button"
            onClick={() => onStart(stageId, selectedTables)}
            disabled={selectedTables.length === 0}
            className={`w-full text-base sm:text-xl font-black py-3.5 rounded-2xl shadow-2xl flex items-center justify-center gap-2 transition-all ${
              selectedTables.length === 0
                ? 'bg-slate-400 text-slate-200 cursor-not-allowed'
                : isFun
                  ? 'bg-gradient-to-r from-amber-300 via-amber-400 to-orange-400 hover:brightness-105 text-slate-900 border-b-4 border-orange-600 active:border-b-0 active:translate-y-[2px] font-fun'
                  : 'bg-slate-900 hover:bg-slate-800 text-white active:scale-[0.99]'
            }`}
          >
            {isFun ? '🚀 ¡A POR EL RETO!' : 'Empezar reto'}
          </button>
        </div>
      </footer>
    </div>
  )
}
