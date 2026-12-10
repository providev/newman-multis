import { useState, useEffect, useRef, useCallback } from 'react'
import { useFocusMode } from '../../context/FocusModeContext'
import Numpad from '../shared/Numpad'
import OptionButtons from '../shared/OptionButtons'
import ProgressBar from '../shared/ProgressBar'
import ModeSwitch from '../shared/ModeSwitch'
import ConfettiBurst from '../shared/ConfettiBurst'
import Character from '../game/Character'

const PRAISE = ['¡Genial!', '¡Súper!', '¡Crack!', '¡Brillante!', '¡Imparable!']

export default function TrainingPlaying({ state, config, character, handleAnswer, setPendingInput, onFinish, onBack }) {
  const { isFun } = useFocusMode()
  const { phase, questions, currentIndex, score, streak, totalTime, timeLeft, feedbackType, feedbackAnswer, answers } = state
  const [currentInput, setCurrentInput] = useState('')
  const [burstKey, setBurstKey] = useState(0)
  const finishedCalled = useRef(false)
  const prevFeedbackRef = useRef(null)

  const q = questions[currentIndex]

  useEffect(() => {
    if (phase === 'finished' && !finishedCalled.current) {
      finishedCalled.current = true
      const t = config.timeMode === 'stopwatch' ? totalTime : config.countdownSecs
      onFinish(score, t, questions, answers)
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

  // Physical keyboard support
  useEffect(() => {
    const onKeyDown = (e) => {
      if (phase !== 'playing' || !q) return
      if (config.gameMode === 'input') {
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
      } else if (config.gameMode === 'test') {
        const idx = ['1', '2', '3', '4'].indexOf(e.key)
        if (idx !== -1 && q.options[idx] !== undefined) {
          e.preventDefault()
          handleAnswer(q.options[idx])
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [phase, q, config.gameMode, inputHandler, handleAnswer])

  const timeDisplay = config.timeMode === 'countdown' ? `${timeLeft}s` : `${totalTime}s`
  const charMood = phase === 'feedback'
    ? (feedbackType === 'correct' ? (streak >= 3 ? 'excited' : 'happy') : 'sad')
    : (streak >= 3 ? 'happy' : 'idle')
  const praiseWord = PRAISE[(currentIndex + streak) % PRAISE.length]

  return (
    <div className={`h-full w-full flex flex-col ${isFun ? 'bg-gradient-to-b from-indigo-50 via-white to-indigo-50/40' : 'bg-slate-50'}`}>
      {/* Header */}
      <header className={`px-3 sm:px-6 py-2 sm:py-3 shrink-0 shadow-md ${
        isFun ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-b-2xl' : 'bg-white text-slate-900 border-b border-slate-200'
      }`}>
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onBack}
              aria-label="Salir"
              className={`p-1.5 sm:p-2 rounded-xl transition-colors ${
                isFun ? 'bg-white/20 hover:bg-white/30' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <span className={`px-2.5 py-1 rounded-xl font-black text-xs sm:text-sm ${
              isFun ? 'bg-indigo-900/40 text-white' : 'bg-slate-100 text-slate-800'
            }`}>
              {currentIndex + 1} / {config.numQuestions}
            </span>
            {isFun && streak >= 2 && (
              <span className="px-2.5 py-1 rounded-full bg-amber-400 text-slate-900 font-black text-xs animate-pop-in">
                🔥 x{streak}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className={`flex items-center gap-1 font-black text-xs sm:text-base px-2.5 py-1 rounded-xl ${
              isFun ? 'bg-white/15 text-amber-300' : 'bg-emerald-50 text-emerald-700'
            }`}>
              <span>✓</span>
              <span>{score}</span>
            </div>
            <div className={`flex items-center gap-1 font-bold text-xs sm:text-base ${
              isFun ? 'text-white' : 'text-slate-600'
            }`}>
              <span>⏱</span>
              <span>{timeDisplay}</span>
            </div>
            <ModeSwitch compact tone={isFun ? 'dark' : 'light'} />
          </div>
        </div>
      </header>

      {/* Center Stage */}
      <div className="flex-1 min-h-0 flex flex-col items-center justify-center px-4 py-2 relative overflow-hidden">
        {/* Feedback Overlay */}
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
          <div className="mb-1 sm:mb-2 compact-hide">
            <Character mood={charMood} size="md" variant={character} />
          </div>
        )}

        {q && (
          <div className="flex flex-col items-center text-center">
            <div className={`font-bold text-xs sm:text-base mb-0.5 sm:mb-2 ${isFun ? 'text-indigo-400' : 'text-slate-400'}`}>
              Tabla del {q.table}
            </div>
            <div className={`font-black tracking-wide leading-none ${
              isFun
                ? 'font-fun text-[clamp(38px,11vw,76px)] text-indigo-700'
                : 'text-[clamp(42px,11vw,80px)] text-slate-900'
            }`}>
              {q.table} × {q.multiplier}
            </div>
          </div>
        )}

        {config.timeMode === 'countdown' && (
          <ProgressBar key={currentIndex} current={timeLeft} max={config.countdownSecs} />
        )}

        {config.gameMode === 'input' && (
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

      {/* Controls Dock */}
      <div className={`px-3 sm:px-6 py-3 sm:py-5 shrink-0 ${
        isFun ? 'bg-white rounded-t-3xl shadow-[0_-10px_40px_-15px_rgba(79,70,229,0.18)]' : 'bg-white border-t border-slate-200'
      }`}>
        <div className="max-w-2xl mx-auto">
          {config.gameMode === 'test' && q ? (
            <OptionButtons options={q.options} onSelect={handleAnswer} disabled={phase !== 'playing'} />
          ) : (
            <Numpad onInput={inputHandler} disabled={phase !== 'playing'} />
          )}
        </div>
      </div>
    </div>
  )
}
