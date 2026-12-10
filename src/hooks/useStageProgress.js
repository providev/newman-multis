import { useState, useCallback, useMemo } from 'react'
import { getStageProgress, saveStageProgress } from '../utils/storage'
import { stages } from '../stages'

export function useStageProgress() {
  const [progress, setProgress] = useState(() => getStageProgress())

  const getStageState = useCallback((stageId) => {
    return progress[stageId] || { completed: false, attempts: 0, consecutiveWins: 0, stars: 0, bestScore: 0 }
  }, [progress])

  const completeAttempt = useCallback((stageId, won, score = 0, stars = 0) => {
    setProgress(prev => {
      const stage = stages.find(s => s.id === stageId)
      const current = prev[stageId] || { completed: false, attempts: 0, consecutiveWins: 0, bestScore: 0, stars: 0 }

      const newState = {
        ...current,
        attempts: current.attempts + 1,
        bestScore: Math.max(current.bestScore || 0, score),
      }

      if (won) {
        newState.consecutiveWins = (current.consecutiveWins || 0) + 1
        if (newState.consecutiveWins >= (stage?.consecutiveWins || 1)) {
          newState.completed = true
        }
        const earnedStars = stars > 0 ? stars : 1
        newState.stars = Math.max(current.stars || 0, earnedStars)
      } else {
        newState.consecutiveWins = 0
      }

      const next = { ...prev, [stageId]: newState }
      saveStageProgress(next)
      return next
    })
  }, [])

  const isStageUnlocked = useCallback((stageId) => {
    const idx = stages.findIndex(s => s.id === stageId)
    if (idx === 0) return true
    const prevStage = stages[idx - 1]
    const prevState = progress[prevStage.id]
    return prevState?.completed === true
  }, [progress])

  const currentStageId = useMemo(() => {
    for (const stage of stages) {
      const s = progress[stage.id]
      if (!s?.completed) return stage.id
    }
    return stages[stages.length - 1].id
  }, [progress])

  const allCompleted = useMemo(() => {
    return stages.every(s => progress[s.id]?.completed)
  }, [progress])

  const totalStars = useMemo(() => {
    return stages.reduce((sum, s) => {
      const st = progress[s.id]
      if (!st) return sum
      const stageStars = st.stars ?? (st.completed ? 1 : 0)
      return sum + stageStars
    }, 0)
  }, [progress])

  const maxStars = stages.length * 3

  const resetProgress = useCallback(() => {
    saveStageProgress({})
    setProgress({})
  }, [])

  return {
    progress,
    getStageState,
    completeAttempt,
    isStageUnlocked,
    currentStageId,
    allCompleted,
    totalStars,
    maxStars,
    resetProgress,
  }
}
