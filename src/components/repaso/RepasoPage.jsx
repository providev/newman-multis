import { useState } from 'react'
import { useFocusMode } from '../../context/FocusModeContext'
import ModeSwitch from '../shared/ModeSwitch'

const ALL_TABLES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

export default function RepasoPage({ onBack }) {
  const { isFun } = useFocusMode()
  const [selectedTable, setSelectedTable] = useState(2)
  const [inverted, setInverted] = useState(false)
  const [hideAnswers, setHideAnswers] = useState(false)
  const [revealed, setRevealed] = useState({})

  const handleSelectTable = (num) => {
    setSelectedTable(num)
    setRevealed({})
  }

  const toggleRow = (mult) => {
    if (!hideAnswers) return
    setRevealed(prev => ({ ...prev, [mult]: !prev[mult] }))
  }

  return (
    <div className={`h-full w-full flex flex-col ${isFun ? 'bg-gradient-to-b from-indigo-50 via-white to-amber-50/40' : 'bg-slate-50'}`}>
      <header className={`px-3 sm:px-6 py-2.5 sm:py-3.5 shrink-0 shadow-md ${
        isFun ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-b-2xl' : 'bg-white text-slate-900 border-b border-slate-200'
      }`}>
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-2">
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
            <h1 className={`text-lg sm:text-2xl font-black ${isFun ? 'font-fun' : ''}`}>📖 Repaso</h1>
          </div>
          <ModeSwitch compact tone={isFun ? 'dark' : 'light'} />
        </div>
      </header>

      <div className="flex-1 min-h-0 overflow-y-auto px-3 sm:px-6 py-4">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-[320px_1fr] gap-4 sm:gap-6 items-start">
          {/* Controls column */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-col gap-4">
            <div>
              <div className="text-xs sm:text-sm font-extrabold text-slate-700 mb-2">Elige una tabla:</div>
              <div className="grid grid-cols-5 gap-2">
                {ALL_TABLES.map(num => {
                  const active = selectedTable === num
                  return (
                    <button
                      key={num}
                      type="button"
                      onClick={() => handleSelectTable(num)}
                      className={`h-10 sm:h-11 rounded-xl font-black text-base transition-all ${
                        active
                          ? isFun
                            ? 'bg-emerald-500 text-white border-b-4 border-emerald-700 shadow-sm'
                            : 'bg-slate-900 text-white shadow-sm'
                          : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200'
                      }`}
                    >
                      {num}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="flex flex-col gap-2.5 pt-2 border-t border-slate-100">
              <label className="flex items-center justify-between gap-2 text-xs sm:text-sm text-slate-700 font-bold cursor-pointer">
                <span>Formato invertido (n × tabla)</span>
                <input
                  type="checkbox"
                  checked={inverted}
                  onChange={e => setInverted(e.target.checked)}
                  className="w-4 h-4 accent-emerald-600"
                />
              </label>

              <label className="flex items-center justify-between gap-2 text-xs sm:text-sm text-slate-700 font-bold cursor-pointer">
                <span>Ocultar resultados (autoevaluación)</span>
                <input
                  type="checkbox"
                  checked={hideAnswers}
                  onChange={e => { setHideAnswers(e.target.checked); setRevealed({}) }}
                  className="w-4 h-4 accent-indigo-600"
                />
              </label>

              {hideAnswers && (
                <p className="text-xs text-indigo-600 bg-indigo-50 rounded-xl px-3 py-2 font-semibold">
                  Toca cualquier fila para comprobar el resultado.
                </p>
              )}
            </div>
          </div>

          {/* Table card */}
          <div className="bg-white rounded-3xl border border-slate-200 p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className={`text-xl sm:text-2xl font-black ${isFun ? 'font-fun text-emerald-700' : 'text-slate-900'}`}>
                Tabla del {selectedTable}
              </h2>
              {hideAnswers && (
                <button
                  type="button"
                  onClick={() => setRevealed({})}
                  className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
                >
                  Ocultar todo
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {Array.from({ length: 10 }, (_, i) => i + 1).map(mult => {
                const a = inverted ? mult : selectedTable
                const b = inverted ? selectedTable : mult
                const result = a * b
                const isShown = !hideAnswers || !!revealed[mult]

                return (
                  <button
                    key={mult}
                    type="button"
                    onClick={() => toggleRow(mult)}
                    className={`flex items-center justify-between px-4 py-2.5 rounded-xl border transition-all ${
                      hideAnswers ? 'cursor-pointer hover:border-indigo-300 active:scale-[0.99]' : 'cursor-default'
                    } ${
                      isFun
                        ? 'bg-slate-50/70 border-slate-200'
                        : 'bg-white border-slate-200'
                    }`}
                  >
                    <span className="font-mono text-base sm:text-lg font-bold text-slate-700">
                      {a} <span className="text-slate-400">×</span> {b} <span className="text-slate-400">=</span>
                    </span>
                    <span
                      className={`font-mono text-lg sm:text-xl font-black px-2.5 py-0.5 rounded-lg transition-all ${
                        isShown
                          ? isFun
                            ? 'text-emerald-600 bg-emerald-50'
                            : 'text-indigo-700 bg-indigo-50'
                          : 'text-indigo-400 bg-indigo-100/70'
                      }`}
                    >
                      {isShown ? result : '?'}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
