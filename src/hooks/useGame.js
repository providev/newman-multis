import { useState, useEffect, useRef, useCallback } from 'react'
import { generateQuestions, generateErrorQuestions } from '../utils/gameLogic'
import { addErrorFact } from '../utils/storage'

export function useGame(config) {
  const {
    numQuestions,
    countdownSecs,
    timeLimit,
    selectedTables,
  } = config

  const [state, setState] = useState({
    phase: 'idle',
    questions: [],
    currentIndex: 0,
    score: 0,
    streak: 0,
    maxStreak: 0,
    totalTime: 0,
    timeLeft: countdownSecs ?? null,
    feedbackType: null,
    feedbackAnswer: null,
    answers: [],
  })

  const timerRef = useRef(null)
  const feedbackRef = useRef(null)
  const prevFeedbackRef = useRef(null)
  const pendingInputRef = useRef(null)
  const [gameKey, setGameKey] = useState(0)

  // Register error facts when an answer is marked incorrect
  useEffect(() => {
    if (state.feedbackType === 'incorrect' && prevFeedbackRef.current !== 'incorrect') {
      const q = state.questions[state.currentIndex]
      if (q) addErrorFact(q.table, q.multiplier)
    }
    prevFeedbackRef.current = state.feedbackType
  }, [state.feedbackType, state.questions, state.currentIndex])

  const setPendingInput = (val) => { pendingInputRef.current = val }

  const clearAllTimers = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current)
    if (feedbackRef.current) clearTimeout(feedbackRef.current)
  }, [])

  const startGame = useCallback((overrides) => {
    clearAllTimers()
    const tables = overrides?.selectedTables ?? selectedTables
    const n = overrides?.numQuestions ?? numQuestions
    const cs = overrides?.countdownSecs ?? countdownSecs
    const errors = overrides?.errorFacts ?? null
    const questions = errors?.length
      ? generateErrorQuestions(errors, n)
      : generateQuestions(tables, n)
    setState({
      phase: 'playing',
      questions,
      currentIndex: 0,
      score: 0,
      streak: 0,
      maxStreak: 0,
      totalTime: 0,
      timeLeft: cs ?? null,
      feedbackType: null,
      feedbackAnswer: null,
      answers: [],
    })
    setGameKey(k => k + 1)
  }, [selectedTables, numQuestions, countdownSecs, clearAllTimers])

  const finish = useCallback(() => {
    clearAllTimers()
    setState(prev => ({ ...prev, phase: 'finished', feedbackType: null, feedbackAnswer: null }))
  }, [clearAllTimers])

  const stopGame = useCallback(() => {
    clearAllTimers()
    setState(prev => ({ ...prev, phase: 'idle' }))
  }, [clearAllTimers])

  const handleAnswer = useCallback((answer) => {
    setState(prev => {
      if (prev.phase !== 'playing' || prev.feedbackType) return prev
      const q = prev.questions[prev.currentIndex]
      if (!q) return prev
      const isCorrect = answer === q.answer
      const newScore = isCorrect ? prev.score + 1 : prev.score
      const newStreak = isCorrect ? prev.streak + 1 : 0
      const newMaxStreak = Math.max(prev.maxStreak, newStreak)
      const newAnswerRecord = { question: q, userAnswer: answer, isCorrect }
      const delay = isCorrect ? 800 : 2000
      const totalQ = prev.questions.length

      if (timerRef.current) clearInterval(timerRef.current)

      feedbackRef.current = setTimeout(() => {
        setState(p => {
          const n = p.currentIndex + 1
          if (n >= totalQ) {
            return { ...p, phase: 'finished', feedbackType: null, feedbackAnswer: null }
          }
          return {
            ...p,
            phase: 'playing',
            currentIndex: n,
            feedbackType: null,
            feedbackAnswer: null,
            timeLeft: countdownSecs ?? null,
          }
        })
      }, delay)

      return {
        ...prev,
        phase: 'feedback',
        feedbackType: isCorrect ? 'correct' : 'incorrect',
        feedbackAnswer: q.answer,
        score: newScore,
        streak: newStreak,
        maxStreak: newMaxStreak,
        answers: [...prev.answers, newAnswerRecord],
      }
    })
  }, [countdownSecs])

  useEffect(() => {
    if (state.phase !== 'playing') return
    timerRef.current = setInterval(() => {
      setState(prev => {
        if (prev.phase !== 'playing') return prev

        const newTotalTime = prev.totalTime + 1

        if (countdownSecs) {
          const t = prev.timeLeft - 1
          if (t <= 0) {
            const q = prev.questions[prev.currentIndex]
            const totalQ = prev.questions.length
            if (timerRef.current) clearInterval(timerRef.current)

            const typedAnswer = pendingInputRef.current
            pendingInputRef.current = null

            let userAnswer = null
            let isCorrect = false
            let feedbackType = 'incorrect'
            let delay = 1700
            let newScore = prev.score
            let newStreak = 0
            let newMaxStreak = prev.maxStreak

            if (typedAnswer !== null && typedAnswer !== '') {
              const parsed = parseInt(typedAnswer, 10)
              if (!isNaN(parsed)) {
                userAnswer = parsed
                if (parsed === q.answer) {
                  isCorrect = true
                  feedbackType = 'correct'
                  delay = 800
                  newScore = prev.score + 1
                  newStreak = prev.streak + 1
                  newMaxStreak = Math.max(prev.maxStreak, newStreak)
                }
              }
            }

            feedbackRef.current = setTimeout(() => {
              setState(p => {
                const n = p.currentIndex + 1
                if (n >= totalQ) {
                  return { ...p, phase: 'finished', feedbackType: null, feedbackAnswer: null }
                }
                return {
                  ...p,
                  phase: 'playing',
                  currentIndex: n,
                  feedbackType: null,
                  feedbackAnswer: null,
                  timeLeft: countdownSecs ?? null,
                }
              })
            }, delay)

            return {
              ...prev,
              phase: 'feedback',
              feedbackType,
              feedbackAnswer: q?.answer ?? -1,
              timeLeft: 0,
              totalTime: newTotalTime,
              score: newScore,
              streak: newStreak,
              maxStreak: newMaxStreak,
              answers: [...prev.answers, { question: q, userAnswer, isCorrect }],
            }
          }
          return { ...prev, timeLeft: t, totalTime: newTotalTime }
        }

        return { ...prev, totalTime: newTotalTime }
      })
    }, 1000)

    return () => { if (timerRef.current) clearInterval(timerRef.current) }
  }, [state.phase, countdownSecs, timeLimit, clearAllTimers, gameKey])

  useEffect(() => {
    return () => clearAllTimers()
  }, [clearAllTimers])

  return {
    state,
    startGame,
    handleAnswer,
    advance: finish,
    finish,
    stopGame,
    setPendingInput,
  }
}
