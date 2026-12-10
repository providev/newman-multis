import { useFocusMode } from '../../context/FocusModeContext'
import { getErrorFacts } from '../../utils/storage'
import ModeSwitch from '../shared/ModeSwitch'

const ALL_TABLES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
const QUESTION_OPTIONS = [5, 10, 20]

export default function TrainingSetup({ config, setConfig, onStart, onRanking, onBack }) {
  const { isFun } = useFocusMode()
  const errorCount = getErrorFacts().length

  const toggleTable = (num) => {
    setConfig(prev => ({
      ...prev,
      selectedTables: prev.selectedTables.includes(num)
        ? prev.selectedTables.filter(n => n !== num)
        : [...prev.selectedTables, num],
    }))
  }

  const applyPreset = (tables) => {
    setConfig(prev => ({ ...prev, reviewErrors: false, selectedTables: tables }))
  }

  const setMode = (mode) => setConfig(prev => ({ ...prev, gameMode: mode }))
  const setTimeMode = (mode) => setConfig(prev => ({ ...prev, timeMode: mode }))
  const setNumQ = (n) => setConfig(prev => ({ ...prev, numQuestions: n }))
  const setCountdown = (s) => setConfig(prev => ({ ...prev, timeMode: 'countdown', countdownSecs: s }))

  const canStart = config.reviewErrors ? errorCount > 0 : config.selectedTables.length > 0

  return (
    <div className={`h-full w-full flex flex-col ${isFun ? 'bg-gradient-to-b from-indigo-50 via-white to-sky-50' : 'bg-slate-50'}`}>
      <header className={`px-3 sm:px-6 py-2.5 sm:py-3.5 shrink-0 shadow-md ${
        isFun ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-b-2xl' : 'bg-white text-slate-900 border-b border-slate-200'
      }`}>
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onBack}
              aria-label="Volver"
              className={`p-2 rounded-xl transition-colors ${
                isFun ? 'bg-white/20 hover:bg-white/30 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M19 12H5" /><polyline points="12 19 5 12 12 5" />
              </svg>
            </button>
            <h1 className={`text-lg sm:text-2xl font-black ${isFun ? 'font-fun' : ''}`}>📚 Training</h1>
          </div>
          <ModeSwitch compact tone={isFun ? 'dark' : 'light'} />
        </div>
      </header>

      <div className="flex-1 min-h-0 overflow-y-auto px-3 sm:px-6 py-3 sm:py-5">
        <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          {/* Card 1: Tables */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="text-xs sm:text-sm font-extrabold text-slate-800">1. Tablas a practicar</span>
              <div className="flex gap-1">
                <button type="button" onClick={() => applyPreset(ALL_TABLES)}
                  className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 hover:bg-indigo-100">Todas</button>
                <button type="button" onClick={() => applyPreset([1, 2, 3, 4, 5])}
                  className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 hover:bg-slate-200">1–5</button>
                <button type="button" onClick={() => applyPreset([6, 7, 8, 9])}
                  className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 hover:bg-slate-200">6–9</button>
                <button type="button" onClick={() => applyPreset([])}
                  className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-500 hover:bg-slate-200">Limpiar</button>
              </div>
            </div>

            <div className={`grid grid-cols-5 gap-2 ${config.reviewErrors ? 'pointer-events-none opacity-35' : ''}`}>
              {ALL_TABLES.map(num => {
                const active = config.selectedTables.includes(num)
                return (
                  <button
                    key={num}
                    type="button"
                    onClick={() => toggleTable(num)}
                    className={`h-10 rounded-xl font-black text-sm sm:text-base transition-all ${
                      active
                        ? isFun
                          ? 'bg-indigo-500 text-white border-b-4 border-indigo-700 shadow-sm'
                          : 'bg-slate-900 text-white shadow-sm'
                        : 'bg-slate-50 text-slate-500 border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {num}
                  </button>
                )
              })}
            </div>

            <label className={`flex items-center justify-between gap-2 text-xs sm:text-sm font-bold pt-2 border-t border-slate-100 ${errorCount === 0 ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer text-slate-700'}`}>
              <span>Repasar últimos errores ({errorCount})</span>
              <input
                type="checkbox"
                disabled={errorCount === 0}
                checked={!!config.reviewErrors}
                onChange={e => setConfig(prev => ({ ...prev, reviewErrors: e.target.checked }))}
                className="w-4 h-4 accent-indigo-600"
              />
            </label>
          </div>

          {/* Card 2: Mode & Challenge */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-col gap-3.5">
            <div>
              <div className="text-xs sm:text-sm font-extrabold text-slate-800 mb-1.5">2. Tipo de respuesta</div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setMode('test')}
                  className={`py-2 rounded-xl font-bold text-xs sm:text-sm transition-all ${
                    config.gameMode === 'test'
                      ? isFun
                        ? 'bg-emerald-500 text-white border-b-4 border-emerald-700'
                        : 'bg-slate-900 text-white'
                      : 'bg-slate-50 text-slate-600 border border-slate-200'
                  }`}
                >
                  📝 Tipo Test
                </button>
                <button
                  type="button"
                  onClick={() => setMode('input')}
                  className={`py-2 rounded-xl font-bold text-xs sm:text-sm transition-all ${
                    config.gameMode === 'input'
                      ? isFun
                        ? 'bg-emerald-500 text-white border-b-4 border-emerald-700'
                        : 'bg-slate-900 text-white'
                      : 'bg-slate-50 text-slate-600 border border-slate-200'
                  }`}
                >
                  ⌨️ Teclado
                </button>
              </div>
            </div>

            <div>
              <div className="text-xs sm:text-sm font-extrabold text-slate-800 mb-1.5">3. Nº de preguntas</div>
              <div className="grid grid-cols-3 gap-2">
                {QUESTION_OPTIONS.map(n => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setNumQ(n)}
                    className={`py-2 rounded-xl font-black text-xs sm:text-sm transition-all ${
                      config.numQuestions === n
                        ? isFun
                          ? 'bg-indigo-500 text-white border-b-4 border-indigo-700'
                          : 'bg-slate-900 text-white'
                        : 'bg-slate-50 text-slate-600 border border-slate-200'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs sm:text-sm font-extrabold text-slate-800 mb-1.5">4. Ritmo</div>
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => setTimeMode('stopwatch')}
                  className={`w-full py-2 rounded-xl font-bold text-xs sm:text-sm transition-all ${
                    config.timeMode === 'stopwatch'
                      ? isFun
                        ? 'bg-amber-500 text-white border-b-4 border-amber-700'
                        : 'bg-slate-900 text-white'
                      : 'bg-slate-50 text-slate-600 border border-slate-200'
                  }`}
                >
                  ⏱️ Sin prisa (Cronómetro)
                </button>
                <div
                  onClick={() => setTimeMode('countdown')}
                  className={`w-full px-3 py-2 rounded-xl border flex items-center justify-between cursor-pointer transition-colors ${
                    config.timeMode === 'countdown'
                      ? isFun
                        ? 'bg-amber-50 border-amber-400'
                        : 'bg-slate-100 border-slate-900'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <span className="font-bold text-xs sm:text-sm text-slate-700">⏳ Cuenta atrás</span>
                  <div className="flex gap-1">
                    {[5, 10, 15].map(s => (
                      <button
                        key={s}
                        type="button"
                        onClick={(e) => { e.stopPropagation(); setCountdown(s) }}
                        className={`px-2.5 py-1 rounded-lg font-bold text-xs transition-colors ${
                          config.timeMode === 'countdown' && config.countdownSecs === s
                            ? isFun
                              ? 'bg-amber-500 text-white'
                              : 'bg-slate-900 text-white'
                            : 'bg-white text-slate-600 border border-slate-200'
                        }`}
                      >
                        {s}s
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <footer className="px-3 sm:px-6 py-3 bg-white/90 border-t border-slate-200 shrink-0">
        <div className="max-w-3xl mx-auto flex gap-2.5">
          <button
            type="button"
            onClick={onRanking}
            className="w-16 sm:w-20 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-2xl flex flex-col justify-center items-center gap-0.5 py-2 transition-colors"
          >
            <span className="text-lg">🏆</span>
            <span className="text-[11px] font-bold">Top</span>
          </button>
          <button
            type="button"
            onClick={onStart}
            disabled={!canStart}
            className={`flex-1 text-base sm:text-lg font-black py-3 rounded-2xl shadow-md flex justify-center items-center gap-2 transition-all ${
              !canStart
                ? 'bg-slate-300 text-white cursor-not-allowed'
                : isFun
                  ? 'bg-gradient-to-r from-indigo-500 to-violet-600 hover:brightness-105 text-white border-b-4 border-indigo-800 active:border-b-0 active:translate-y-[2px] font-fun'
                  : 'bg-slate-900 hover:bg-slate-800 text-white active:scale-[0.99]'
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
            {canStart ? 'EMPEZAR' : 'Elige al menos una tabla'}
          </button>
        </div>
      </footer>
    </div>
  )
}
