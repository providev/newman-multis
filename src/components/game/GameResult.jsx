import { useState } from 'react'
import { useFocusMode } from '../../context/FocusModeContext'
import Character from './Character'
import Fireworks from './Fireworks'
import ConfettiBurst from '../shared/ConfettiBurst'
import AnswerReviewModal from '../shared/AnswerReviewModal'

export default function GameResult({ stage, nextStage, result, onRetry, onNextStage, onContinue, character }) {
  const { isFun } = useFocusMode()
  const { won, score, total, totalTime, stars = 0, maxStreak = 0, questions, answers } = result
  const passed = won
  const [showReview, setShowReview] = useState(false)

  const theme = stage.theme || {
    from: '#312e81',
    to: '#4f46e5',
    accent: '#818cf8',
    dark: '#1e1b4b',
  }

  const timedOutTotal =
    stage.timeConstraint?.type === 'total' &&
    totalTime > stage.timeConstraint.seconds &&
    score >= stage.requiredCorrect

  const missingCorrect = Math.max(0, stage.requiredCorrect - score)
  const extraSeconds = stage.timeConstraint?.type === 'total'
    ? Math.max(0, totalTime - stage.timeConstraint.seconds)
    : 0

  const failSubtitle = timedOutTotal
    ? `Acertaste ${score}/${total}, pero te pasaste por ${extraSeconds}s del límite (${stage.timeConstraint.seconds}s).`
    : missingCorrect === 1
      ? '¡Uy, qué cerca! Te faltó solo 1 acierto.'
      : `Te faltaron ${missingCorrect} aciertos. ¡Repasa tus fallos e inténtalo otra vez!`

  return (
    <div
      className={`h-full w-full flex flex-col justify-between relative overflow-hidden ${
        isFun ? 'text-white' : 'bg-slate-50 text-slate-900'
      }`}
      style={
        isFun
          ? { background: `linear-gradient(160deg, ${theme.from} 0%, ${theme.dark} 100%)` }
          : undefined
      }
    >
      {/* Theatrical Victory Sunburst + Fireworks + Confetti in Fun mode */}
      {passed && isFun && (
        <>
          <div
            className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[160vmax] h-[160vmax] opacity-20 animate-spin-slow"
            style={{
              background:
                'repeating-conic-gradient(from 0deg, rgba(255,255,255,0.28) 0deg 15deg, transparent 15deg 30deg)',
            }}
            aria-hidden="true"
          />
          <Fireworks />
          <ConfettiBurst count={32} spread={185} />
        </>
      )}

      <div className="flex-1 min-h-0 overflow-y-auto flex flex-col items-center justify-center px-4 sm:px-8 py-6 text-center relative z-10">
        {isFun && (
          <div className="mb-3">
            <Character mood={passed ? 'celebrate' : 'sad'} size="lg" variant={character} />
          </div>
        )}

        {passed ? (
          <>
            {isFun && (
              <div className="flex items-center gap-2.5 mb-2 text-4xl sm:text-5xl">
                {[1, 2, 3].map(n => (
                  <span
                    key={n}
                    className={n <= stars ? 'animate-pop-in drop-shadow-lg' : 'opacity-25'}
                    style={{ animationDelay: `${n * 140}ms` }}
                  >
                    ⭐
                  </span>
                ))}
              </div>
            )}
            <h1 className={`text-3xl sm:text-4xl font-black mb-1 ${isFun ? 'font-fun' : ''}`}>
              {isFun ? '¡Reto superado! 🎉' : 'Reto superado'}
            </h1>
            <p className={`text-sm sm:text-lg mb-5 ${isFun ? 'text-white/85' : 'text-slate-500'}`}>
              {stage.name} completado {!isFun && `· ${stars}/3 estrellas`}
            </p>
          </>
        ) : (
          <>
            <h1 className={`text-3xl sm:text-4xl font-black mb-1 ${isFun ? 'font-fun' : ''}`}>
              ¡Casi lo tienes!
            </h1>
            <p className={`text-sm sm:text-base mb-5 max-w-sm ${isFun ? 'text-white/85' : 'text-slate-500'}`}>
              {failSubtitle}
            </p>
          </>
        )}

        <div className={`rounded-3xl p-5 sm:p-6 w-full max-w-sm border ${
          isFun
            ? 'bg-slate-950/35 backdrop-blur-md border-white/20 shadow-2xl'
            : 'bg-white border-slate-200 shadow-sm'
        }`}>
          <div className="flex justify-between items-center mb-3">
            <span className={`text-sm sm:text-base font-bold ${isFun ? 'text-white/80' : 'text-slate-500'}`}>Aciertos</span>
            <span className="flex items-center gap-2">
              {questions && answers && (
                <button
                  type="button"
                  onClick={() => setShowReview(true)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                    isFun ? 'bg-white/15 hover:bg-white/25 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  Revisar
                </button>
              )}
              <span className={`text-2xl sm:text-3xl font-black ${
                passed
                  ? isFun ? 'text-emerald-300' : 'text-emerald-600'
                  : isFun ? 'text-rose-300' : 'text-rose-600'
              }`}>
                {score}/{total}
              </span>
            </span>
          </div>

          <div className={`w-full h-px my-3 ${isFun ? 'bg-white/15' : 'bg-slate-100'}`} />

          <div className="flex justify-between items-center">
            <span className={`text-sm sm:text-base font-bold ${isFun ? 'text-white/80' : 'text-slate-500'}`}>Tiempo</span>
            <span className={`text-2xl sm:text-3xl font-black ${isFun ? 'text-amber-300' : 'text-slate-900'}`}>{totalTime}s</span>
          </div>

          {isFun && maxStreak >= 2 && (
            <>
              <div className="w-full h-px bg-white/15 my-3" />
              <div className="flex justify-between items-center">
                <span className="text-sm sm:text-base font-bold text-white/80">Mejor racha</span>
                <span className="text-xl sm:text-2xl font-black text-orange-300">🔥 {maxStreak}</span>
              </div>
            </>
          )}

          <div className="mt-3 flex justify-center">
            <span className={`text-xs font-bold px-3 py-1 rounded-full ${
              score >= stage.requiredCorrect
                ? isFun ? 'bg-emerald-500/25 text-emerald-200' : 'bg-emerald-50 text-emerald-700'
                : isFun ? 'bg-rose-500/25 text-rose-200' : 'bg-rose-50 text-rose-700'
            }`}>
              Objetivo: {stage.requiredCorrect}/{total}
            </span>
          </div>
        </div>
      </div>

      <footer className="px-4 py-3 sm:p-5 shrink-0 relative z-10">
        <div className="max-w-md mx-auto flex flex-col gap-2">
          {passed ? (
            <button
              type="button"
              onClick={onNextStage}
              className={`w-full text-base sm:text-lg font-black py-3.5 px-4 rounded-2xl shadow-xl flex items-center justify-center gap-2 transition-all ${
                isFun
                  ? 'bg-gradient-to-r from-amber-300 via-amber-400 to-orange-400 hover:brightness-105 text-slate-900 border-b-4 border-orange-600 active:border-b-0 active:translate-y-[2px] font-fun'
                  : 'bg-slate-900 hover:bg-slate-800 text-white'
              }`}
            >
              {nextStage
                ? `Siguiente reto: ${nextStage.icon} ${nextStage.name} →`
                : '🏆 ¡Ver trofeo final!'}
            </button>
          ) : (
            <button
              type="button"
              onClick={onRetry}
              className={`w-full text-base sm:text-lg font-black py-3.5 rounded-2xl shadow-xl flex items-center justify-center gap-2 transition-all ${
                isFun
                  ? 'bg-gradient-to-r from-amber-300 to-orange-400 hover:brightness-105 text-slate-900 border-b-4 border-orange-600 active:border-b-0 active:translate-y-[2px] font-fun'
                  : 'bg-slate-900 hover:bg-slate-800 text-white'
              }`}
            >
              🔄 Reintentar
            </button>
          )}
          <button
            type="button"
            onClick={onContinue}
            className={`w-full text-xs sm:text-sm font-bold py-2 rounded-xl ${
              isFun ? 'text-white/80 hover:text-white' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Volver al mapa
          </button>
        </div>
      </footer>

      {showReview && questions && answers && (
        <AnswerReviewModal questions={questions} answers={answers} onClose={() => setShowReview(false)} />
      )}
    </div>
  )
}
