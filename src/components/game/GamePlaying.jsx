import { useState, useEffect, useRef, useCallback } from 'react'
import { getStageById, getStarsForScore } from '../../stages'
import { useFocusMode } from '../../context/FocusModeContext'
import Numpad from '../shared/Numpad'
import OptionButtons from '../shared/OptionButtons'
import ProgressBar from '../shared/ProgressBar'
import ModeSwitch from '../shared/ModeSwitch'
import ConfettiBurst from '../shared/ConfettiBurst'
import Character from './Character'

const PRAISE = ['¡Genial!', '¡Súper!', '¡Crack!', '¡Brillante!', '¡Imparable!']

export default function GamePlaying({ stageId, character, gameState, handleAnswer, setPendingInput, onFinish, onBack }) {
  const { isFun } = useFocusMode()
  const stage = getStageById(stageId)
  const { phase, questions, currentIndex, score, streak, maxStreak, totalTime, timeLeft, feedbackType, feedbackAnswer, answers } = gameState
  const [currentInput, setCurrentInput] = useState('')
  const [burstKey, setBurstKey] = useState(0)
  const finishedCalled = useRef(false)
  const prevFeedbackRef = useRef(null)

  const theme = stage.theme || {
    worldName: 'Aventura',
    from: '#4f46e5',
    to: '#6366f1',
    accent: '#818cf8',
    dark: '#1e1b4b',
  }

  useEffect(() => {
    if (phase === 'finished' && !finishedCalled.current) {
      finishedCalled.current = true
      const meetsScore = score >= stage.requiredCorrect
      const withinTime = stage.timeConstraint?.type === 'total'
        ? totalTime <= stage.timeConstraint.seconds
        : true
      const won = meetsScore && withinTime
      const stars = getStarsForScore(stage, score, won)
      const timeUsed = stage.timeConstraint?.type === 'perQuestion'
        ? (stage.timeConstraint?.seconds ?? 0)
        : totalTime
      onFinish({ score, total: stage.numQuestions, won, stars, maxStreak, totalTime, timeUsed, questions, answers })
    }
    if (phase !== 'finished') {
      finishedCalled.current = false
    }
  }, [phase])

  useEffect(() => {
    if (phase === 'feedback' && feedbackType && prevFeedbackRef.current !== `${currentIndex}-${feedbackType}`) {
      prevFeedbackRef.current = `${currentIndex}-${feedbackType}`
      if (feedbackType === 'correct') {
        setBurstKey(k => k + 1)
      }
    } else if (phase !== 'feedback') {
      prevFeedbackRef.current = null
    }
  }, [phase, feedbackType, currentIndex])

  useEffect(() => {
    setPendingInput(currentInput)
  }, [currentInput, setPendingInput])

  useEffect(() => {
    setCurrentInput('')
    setPendingInput('')
  }, [currentIndex, setPendingInput])

  const inputHandler = useCallback((val) => {
    if (phase !== 'playing') return
    if (val === 'del') {
      setCurrentInput(prev => prev.slice(0, -1))
    } else if (val === 'ok') {
      if (currentInput !== '') {
        setPendingInput('')
        handleAnswer(parseInt(currentInput, 10))
      }
    } else {
      if (currentInput.length < 3) setCurrentInput(prev => prev + val)
    }
  }, [phase, currentInput, setPendingInput, handleAnswer])

  const q = questions[currentIndex]

  // Physical keyboard support
  useEffect(() => {
    const onKeyDown = (e) => {
      if (phase !== 'playing' || !q) return
      if (stage.gameMode === 'input') {
        if (e.key >= '0' && e.key <= '9') {
          e.preventDefault()
          inputHandler(e.key)
        } else if (e.key === 'Backspace') {
          e.preventDefault()
          inputHandler('del')
        } else if (e.key === 'Enter') {
          e.preventDefault()
          inputHandler('ok')
        }
      } else if (stage.gameMode === 'test') {
        const idx = ['1', '2', '3', '4'].indexOf(e.key)
        if (idx !== -1 && q.options[idx] !== undefined) {
          e.preventDefault()
          handleAnswer(q.options[idx])
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [phase, q, stage.gameMode, inputHandler, handleAnswer])

  const hasPerQuestionTimer = stage.timeConstraint?.type === 'perQuestion'
  const hasTotalTimer = stage.timeConstraint?.type === 'total'
  const totalLimit = hasTotalTimer ? stage.timeConstraint.seconds : null
  const isTotalLow = hasTotalTimer && totalLimit - totalTime <= 10
  const timeDisplay = hasPerQuestionTimer
    ? `${timeLeft}s`
    : hasTotalTimer
      ? `${totalTime}/${totalLimit}s`
      : `${totalTime}s`

  const charMood = phase === 'feedback'
    ? (feedbackType === 'correct' ? (streak >= 3 ? 'excited' : 'happy') : 'sad')
    : (streak >= 3 ? 'happy' : 'idle')
  const praiseWord = PRAISE[(currentIndex + streak) % PRAISE.length]

  const thresholds = stage.starThresholds || [stage.requiredCorrect, stage.numQuestions - 1, stage.numQuestions]
  const scorePct = stage.numQuestions > 0 ? Math.min(100, (score / stage.numQuestions) * 100) : 0
  const isHotStreak = isFun && streak >= 3
  const bubbleText = phase === 'feedback' && feedbackType === 'incorrect'
    ? '¡Tú puedes!'
    : streak >= 4
      ? '🔥 ¡Imparable!'
      : streak >= 2
        ? '⚡ ¡Genial!'
        : null

  return (
    <div className={`h-full w-full flex flex-col ${isFun ? 'bg-gradient-to-b from-slate-50 via-white to-indigo-50/40' : 'bg-slate-50'}`}>
      {/* Stage-Themed Header */}
      <header
        className={`px-3 sm:px-6 py-2 sm:py-3 shrink-0 shadow-md ${
          isFun ? 'text-white rounded-b-2xl' : 'bg-white text-slate-900 border-b border-slate-200'
        }`}
        style={isFun ? { background: `linear-gradient(135deg, ${theme.from}, ${theme.to})` } : undefined}
      >
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={onBack}
              aria-label="Salir"
              className={`p-1.5 sm:p-2 rounded-xl transition-colors shrink-0 ${
                isFun ? 'bg-white/20 hover:bg-white/30' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <span className={`px-2.5 py-1 rounded-xl font-black text-xs sm:text-sm shrink-0 ${
              isFun ? 'bg-black/20 text-white' : 'bg-slate-100 text-slate-800'
            }`}>
              {currentIndex + 1}/{stage.numQuestions}
            </span>
            {isFun && (
              <span className="hidden sm:inline-flex items-center gap-1 text-xs font-extrabold truncate opacity-95">
                <span>{stage.icon}</span>
                <span>{stage.name}</span>
              </span>
            )}
            {isFun && streak >= 2 && (
              <span className="px-2 py-0.5 rounded-full bg-amber-400 text-slate-900 font-black text-xs animate-pop-in shrink-0">
                🔥 x{streak}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className={`flex items-center gap-1 font-black text-xs sm:text-base px-2.5 py-1 rounded-xl ${
              isFun ? 'bg-black/20 text-amber-300' : 'bg-emerald-50 text-emerald-700'
            }`}>
              <span>✓</span>
              <span>{score}/{stage.requiredCorrect}</span>
            </div>
            <div className={`flex items-center gap-1 font-bold text-xs sm:text-base px-2 py-0.5 rounded-lg ${
              isTotalLow
                ? 'bg-rose-500 text-white'
                : isFun ? 'text-white' : 'text-slate-600'
            }`}>
              <span>⏱</span>
              <span>{timeDisplay}</span>
            </div>
            <ModeSwitch compact tone={isFun ? 'dark' : 'light'} />
          </div>
        </div>
      </header>

      {/* Live Star Milestone Bar (Fun Mode only) */}
      {isFun && (
        <div className="px-4 sm:px-6 pt-2.5 shrink-0">
          <div className="max-w-md mx-auto relative h-5 flex items-center">
            <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${scorePct}%`,
                  background: `linear-gradient(90deg, ${theme.from}, #fbbf24)`,
                }}
              />
            </div>
            {thresholds.map((t, idx) => {
              const leftPct = Math.min(97, Math.max(8, (t / stage.numQuestions) * 100))
              const lit = score >= t
              return (
                <div
                  key={idx}
                  style={{ left: `${leftPct}%` }}
                  className={`absolute -translate-x-1/2 w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-black border transition-transform duration-300 ${
                    lit
                      ? 'bg-amber-400 border-amber-200 text-slate-900 scale-110 shadow'
                      : 'bg-white border-slate-300 text-slate-300'
                  }`}
                >
                  ★
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Center Stage */}
      <div className="flex-1 min-h-0 flex flex-col items-center justify-center px-4 py-2 relative overflow-hidden">
        {phase === 'feedback' && feedbackType && (
          <div className={`absolute inset-0 flex items-center justify-center z-20 ${
            isFun ? 'bg-white/80 backdrop-blur-[2px]' : 'bg-slate-50/90'
          }`}>
            {feedbackType === 'correct' && isFun && <ConfettiBurst triggerKey={burstKey} />}
            {feedbackType === 'correct' ? (
              <div className="flex flex-col items-center gap-2 relative">
                {isFun && (
                  <span className="font-fun font-black text-2xl sm:text-3xl text-emerald-600 animate-float-up">
                    {streak >= 3 ? `🔥 ${praiseWord} x${streak}` : praiseWord}
                  </span>
                )}
                <div className={`rounded-full p-5 sm:p-7 shadow-xl text-white ${
                  isFun ? 'bg-emerald-500 animate-pop-in' : 'bg-emerald-600'
                }`}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" className="w-10 h-10 sm:w-14 sm:h-14">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
              </div>
            ) : (
              <div className={`rounded-3xl py-5 px-7 sm:py-7 sm:px-10 shadow-xl flex flex-col items-center text-white ${
                isFun ? 'bg-rose-500 animate-shake' : 'bg-slate-800 border border-slate-700'
              }`}>
                <span className="text-xs sm:text-sm uppercase tracking-wider font-bold opacity-80 mb-1">
                  Respuesta correcta
                </span>
                <span className={`text-2xl sm:text-4xl font-black ${isFun ? 'font-fun' : ''}`}>
                  {q ? `${q.table} × ${q.multiplier} = ${feedbackAnswer}` : `¡Era ${feedbackAnswer}!`}
                </span>
              </div>
            )}
          </div>
        )}

        {isFun && (
          <div className="mb-1 sm:mb-2 compact-hide flex items-center gap-2 relative">
            <Character mood={charMood} size="md" variant={character} />
            {bubbleText && (
              <span className="px-2.5 py-0.5 rounded-full bg-white border border-slate-200 shadow-sm text-xs font-black text-slate-700 animate-pop-in">
                {bubbleText}
              </span>
            )}
          </div>
        )}

        {q && (
          <div
            className={`flex flex-col items-center text-center transition-all ${
              isHotStreak
                ? 'px-6 py-3 sm:px-10 sm:py-4 rounded-3xl bg-amber-50/80 border-2 border-amber-300 shadow-[0_0_30px_rgba(251,191,36,0.35)]'
                : ''
            }`}
          >
            <div className={`font-bold text-xs sm:text-base mb-0.5 sm:mb-1 ${isFun ? 'text-slate-500' : 'text-slate-400'}`}>
              {stage.name} · Tabla del {q.table}
            </div>
            <div
              className={`font-black tracking-wide leading-none ${
                isFun
                  ? 'font-fun text-[clamp(38px,11vw,76px)]'
                  : 'text-[clamp(42px,11vw,80px)] text-slate-900'
              }`}
              style={isFun ? { color: theme.dark } : undefined}
            >
              {q.table} × {q.multiplier}
            </div>
          </div>
        )}

        {hasPerQuestionTimer && (
          <ProgressBar key={currentIndex} current={timeLeft} max={stage.timeConstraint.seconds} />
        )}

        {hasTotalTimer && (
          <div className="mt-2 sm:mt-3 w-full flex justify-center">
            <ProgressBar mode="ratio" current={Math.max(0, totalLimit - totalTime)} max={totalLimit} />
          </div>
        )}

        {stage.gameMode === 'input' && (
          <div className={`mt-2 sm:mt-4 rounded-2xl w-32 sm:w-48 h-12 sm:h-16 flex items-center justify-center text-[clamp(24px,6vw,36px)] sm:text-[42px] font-black shadow-inner ${
            isFun
              ? 'bg-white border-[3px] border-indigo-200 text-indigo-900 font-fun'
              : 'bg-white border-2 border-slate-300 text-slate-900'
          }`}>
            {currentInput}
            <span className={`w-0.5 sm:w-1 h-6 sm:h-8 ml-1 animate-pulse ${isFun ? 'bg-indigo-400' : 'bg-slate-500'}`} />
          </div>
        )}
      </div>

      <div className={`px-3 sm:px-6 py-3 sm:py-5 shrink-0 ${
        isFun ? 'bg-white rounded-t-3xl shadow-[0_-10px_40px_-15px_rgba(15,23,42,0.12)]' : 'bg-white border-t border-slate-200'
      }`}>
        <div className="max-w-2xl mx-auto">
          {stage.gameMode === 'test' && q ? (
            <OptionButtons options={q.options} onSelect={handleAnswer} disabled={phase !== 'playing'} />
          ) : (
            <Numpad onInput={inputHandler} disabled={phase !== 'playing'} />
          )}
        </div>
      </div>
    </div>
  )
}
