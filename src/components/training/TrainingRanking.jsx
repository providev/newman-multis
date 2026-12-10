import { useState } from 'react'
import { useFocusMode } from '../../context/FocusModeContext'
import { getRankings, saveRankings } from '../../utils/storage'
import ModeSwitch from '../shared/ModeSwitch'

export default function TrainingRanking({ onBack }) {
  const { isFun } = useFocusMode()
  const [rankings, setRankings] = useState(() => getRankings())

  const handleDelete = (id) => {
    const next = rankings.filter(r => r.id !== id)
    setRankings(next)
    saveRankings(next)
  }

  const visible = rankings.slice(0, 15)

  return (
    <div className={`h-full w-full flex flex-col ${isFun ? 'bg-gradient-to-b from-indigo-50 via-white to-amber-50/40' : 'bg-slate-50'}`}>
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
            <h1 className={`text-lg sm:text-2xl font-black ${isFun ? 'font-fun' : ''}`}>🏆 Ranking</h1>
          </div>
          <ModeSwitch compact tone={isFun ? 'dark' : 'light'} />
        </div>
      </header>

      <div className="flex-1 min-h-0 overflow-y-auto px-3 sm:px-6 py-4">
        <div className="max-w-3xl mx-auto flex flex-col gap-2.5">
          {visible.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-slate-400 gap-2">
              <span className="text-4xl opacity-40">🏆</span>
              <p className="text-sm sm:text-base font-bold">Aún no hay partidas jugadas.</p>
            </div>
          ) : (
            visible.map((r, i) => {
              const medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i + 1}º`
              return (
                <div key={r.id} className="bg-white p-3 sm:p-4 rounded-2xl shadow-sm flex justify-between items-center border border-slate-200 gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`text-lg sm:text-2xl font-black w-8 text-center shrink-0 ${i < 3 ? '' : 'text-slate-300'}`}>
                      {medal}
                    </div>
                    <div className="min-w-0">
                      <p className="font-black text-base sm:text-xl text-slate-900 truncate">
                        {Math.round(r.percentage)}% <span className="text-xs sm:text-sm font-semibold text-slate-500">({r.score}/{r.total})</span>
                      </p>
                      <p className="text-xs text-slate-500 font-semibold truncate">
                        {r.name && <span className="text-indigo-600 font-bold">{r.name} · </span>}
                        {r.timeMode === 'stopwatch' ? `⏱️ ${r.time}s` : '⏳ Cuenta atrás'} · {r.date}
                      </p>
                      <p className="text-xs text-indigo-600 font-bold truncate">Tablas: {r.tables}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDelete(r.id)}
                    aria-label="Eliminar registro"
                    className="text-rose-400 hover:text-rose-600 p-2 bg-rose-50 rounded-xl hover:bg-rose-100 transition-colors shrink-0"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    </svg>
                  </button>
                </div>
              )
            })
          )}
        </div>
      </div>
    </div>
  )
}
