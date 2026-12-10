import { useState } from 'react'
import { useFocusMode } from '../../context/FocusModeContext'
import AnswerReviewModal from '../shared/AnswerReviewModal'
import ConfettiBurst from '../shared/ConfettiBurst'

export default function TrainingResult({ config, score, maxStreak = 0, totalTime, questions, answers, onMenu, onRetry, onRanking }) {
  const { isFun } = useFocusMode()
  const [showReview, setShowReview] = useState(false)

  const pct = config.numQuestions > 0 ? (score / config.numQuestions) * 100 : 0
  const stars = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 50 ? 1 : 0

  let msg = '¡Sigue practicando!'
  if (score === config.numQuestions) msg = '¡Perfecto! Dominas estas tablas.'
  else if (pct >= 70) msg = '¡Muy buen trabajo!'

  const timeTitle = config.timeMode === 'countdown' ? 'Tiempo por preg.' : 'Tiempo total'
  const timeVal = config.timeMode === 'stopwatch' ? `${totalTime}s` : `${config.countdownSecs}s`

  return (
    <div
      className={`h-full w-full flex flex-col justify-between relative overflow-hidden ${
        isFun ? 'text-white' : 'bg-slate-50 text-slate-900'
      }`}
      style={
        isFun
          ? { background: 'linear-gradient(155deg, #312e81 0%, #4338ca 50%, #4f46e5 100%)' }
          : undefined
      }
    >
      {isFun && stars >= 2 && <ConfettiBurst count={28} spread={170} />}

      <div className="flex-1 min-h-0 overflow-y-auto flex flex-col items-center justify-center px-4 sm:px-8 py-6 text-center relative z-10">
        {isFun ? (
          <div className="flex items-center gap-2 mb-3 text-4xl sm:text-5xl">
            {[1, 2, 3].map(n => (
              <span key={n} className={n <= stars ? 'animate-pop-in' : 'opacity-25'} style={{ animationDelay: `${n * 120}ms` }}>
                ⭐
              </span>
            ))}
          </div>
        ) : (
          <div className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-2">
            Resumen de sesión
          </div>
        )}

        <h1 className={`text-3xl sm:text-4xl font-black mb-1 ${isFun ? 'font-fun' : ''}`}>
          ¡Terminado!
        </h1>
        <p className={`text-sm sm:text-lg mb-6 ${isFun ? 'text-indigo-200' : 'text-slate-500'}`}>{msg}</p>

        <div className={`rounded-3xl p-5 sm:p-6 w-full max-w-sm border ${
          isFun
            ? 'bg-white/12 backdrop-blur-md border-white/20'
            : 'bg-white border-slate-200 shadow-sm'
        }`}>
          <div className="flex justify-between items-center mb-3">
            <span className={`text-sm sm:text-base font-bold ${isFun ? 'text-indigo-100' : 'text-slate-500'}`}>Aciertos</span>
            <span className="flex items-center gap-2">
              {questions && answers && (
                <button
                  type="button"
                  onClick={() => setShowReview(true)}
                  title="Revisar respuestas"
                  className={`rounded-lg px-2 py-1 text-xs font-bold transition-colors ${
                    isFun ? 'bg-white/15 hover:bg-white/25 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  Revisar
                </button>
              )}
              <span className={`text-2xl sm:text-3xl font-black ${isFun ? 'text-emerald-300' : 'text-emerald-600'}`}>
                {score}/{config.numQuestions}
              </span>
            </span>
          </div>

          <div className={`w-full h-px my-3 ${isFun ? 'bg-white/15' : 'bg-slate-100'}`} />

          <div className="flex justify-between items-center">
            <span className={`text-sm sm:text-base font-bold ${isFun ? 'text-indigo-100' : 'text-slate-500'}`}>{timeTitle}</span>
            <span className={`text-2xl sm:text-3xl font-black ${isFun ? 'text-amber-300' : 'text-slate-900'}`}>{timeVal}</span>
          </div>

          {isFun && maxStreak >= 2 && (
            <>
              <div className="w-full h-px bg-white/15 my-3" />
              <div className="flex justify-between items-center">
                <span className="text-sm sm:text-base font-bold text-indigo-100">Mejor racha</span>
                <span className="text-xl sm:text-2xl font-black text-orange-300">🔥 {maxStreak}</span>
              </div>
            </>
          )}
        </div>
      </div>

      <footer className={`px-4 py-3 sm:p-5 shrink-0 relative z-10 ${
        isFun ? 'bg-indigo-950/30' : 'bg-white border-t border-slate-200'
      }`}>
        <div className="max-w-md mx-auto flex flex-col gap-2">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onRetry}
              className={`flex-1 py-3 rounded-2xl font-black text-sm sm:text-base transition-all ${
                isFun
                  ? 'bg-amber-400 hover:bg-amber-300 text-slate-900 border-b-4 border-amber-600 active:border-b-0 active:translate-y-[2px]'
                  : 'bg-slate-900 hover:bg-slate-800 text-white'
              }`}
            >
              Repetir
            </button>
            <button
              type="button"
              onClick={onMenu}
              className={`flex-1 py-3 rounded-2xl font-black text-sm sm:text-base transition-all ${
                isFun
                  ? 'bg-white text-indigo-700 hover:bg-indigo-50 border-b-4 border-indigo-200 active:border-b-0 active:translate-y-[2px]'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
              }`}
            >
              Configurar
            </button>
          </div>
          <button
            type="button"
            onClick={onRanking}
            className={`w-full py-2 rounded-xl font-bold text-xs sm:text-sm transition-colors ${
              isFun ? 'text-indigo-200 hover:text-white' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            🏆 Ver Ranking
          </button>
        </div>
      </footer>

      {showReview && questions && answers && (
        <AnswerReviewModal questions={questions} answers={answers} onClose={() => setShowReview(false)} />
      )}
    </div>
  )
}
