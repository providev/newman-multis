import { useState, useEffect } from 'react'
import { getStageById, stages } from '../../stages'
import { useGame } from '../../hooks/useGame'
import { useStageProgress } from '../../hooks/useStageProgress'
import { getSelectedTables, saveSelectedTables } from '../../utils/storage'
import StagePath from './StagePath'
import GameSetup from './GameSetup'
import GamePlaying from './GamePlaying'
import GameResult from './GameResult'
import ChampionScreen from './ChampionScreen'

export default function GamePage({ onBack, character }) {
  const {
    progress,
    getStageState,
    completeAttempt,
    isStageUnlocked,
    currentStageId,
    allCompleted,
    totalStars,
    maxStars,
    resetProgress,
  } = useStageProgress()
  const [screen, setScreen] = useState('map')
  const [activeStageId, setActiveStageId] = useState(null)
  const [selectedTables, setSelectedTables] = useState(() => getSelectedTables())

  useEffect(() => { saveSelectedTables(selectedTables) }, [selectedTables])
  const [lastResult, setLastResult] = useState(null)
  const [consecutiveWins, setConsecutiveWins] = useState(0)

  const stage = activeStageId ? getStageById(activeStageId) : null
  const stageIdx = activeStageId ? stages.findIndex(s => s.id === activeStageId) : -1
  const nextStage = stageIdx >= 0 && stageIdx + 1 < stages.length ? stages[stageIdx + 1] : null

  const gameConfig = stage ? {
    gameMode: stage.gameMode,
    numQuestions: stage.numQuestions,
    countdownSecs: stage.timeConstraint?.type === 'perQuestion' ? stage.timeConstraint.seconds : null,
    timeLimit: stage.timeConstraint?.type === 'total' ? stage.timeConstraint.seconds : null,
    selectedTables,
  } : { gameMode: 'test', numQuestions: 10, countdownSecs: null, timeLimit: null, selectedTables: [] }

  const { state: gameState, startGame, handleAnswer, stopGame, setPendingInput } = useGame(gameConfig)

  const handleSelectStage = (stageId) => {
    setActiveStageId(stageId)
    setConsecutiveWins(0)
    setScreen('setup')
  }

  const handleStart = (stageId, tables) => {
    const s = getStageById(stageId)
    const cs = s.timeConstraint?.type === 'perQuestion' ? s.timeConstraint.seconds : null
    startGame({ selectedTables: tables, numQuestions: s.numQuestions, countdownSecs: cs })
    setActiveStageId(stageId)
    setSelectedTables(tables)
    setScreen('playing')
  }

  const handleFinish = (result) => {
    const s = getStageById(activeStageId)

    if (result.won) {
      const newConsecutive = consecutiveWins + 1
      setConsecutiveWins(newConsecutive)
      const actuallyWon = newConsecutive >= (s.consecutiveWins || 1)
      completeAttempt(activeStageId, actuallyWon, result.score, result.stars)
      setLastResult({ ...result, consecutiveWins: newConsecutive })
    } else {
      setConsecutiveWins(0)
      completeAttempt(activeStageId, false, result.score, 0)
      setLastResult(result)
    }

    setScreen('result')
  }

  const handleRetry = () => {
    setLastResult(null)
    setScreen('setup')
  }

  const handleNextStage = () => {
    stopGame()
    setLastResult(null)
    setConsecutiveWins(0)
    if (nextStage) {
      setActiveStageId(nextStage.id)
      setScreen('setup')
    } else {
      setActiveStageId(null)
      setScreen('champion')
    }
  }

  const handleContinue = () => {
    stopGame()
    setLastResult(null)
    setActiveStageId(null)
    setConsecutiveWins(0)
    if (allCompleted && lastResult?.won && stage?.id === '8') {
      setScreen('champion')
    } else {
      setScreen('map')
    }
  }

  return (
    <div className="h-full w-full">
      {screen === 'map' && (
        <StagePath
          progress={progress}
          isStageUnlocked={isStageUnlocked}
          currentStageId={currentStageId}
          allCompleted={allCompleted}
          totalStars={totalStars}
          maxStars={maxStars}
          onSelectStage={handleSelectStage}
          onBack={onBack}
          onReset={resetProgress}
          character={character}
        />
      )}
      {screen === 'setup' && activeStageId && (
        <GameSetup
          stageId={activeStageId}
          stageState={getStageState(activeStageId)}
          selectedTables={selectedTables}
          onTableChange={setSelectedTables}
          onStart={handleStart}
          onBack={handleContinue}
        />
      )}
      {screen === 'playing' && activeStageId && selectedTables.length > 0 && (
        <GamePlaying
          stageId={activeStageId}
          character={character}
          gameState={gameState}
          handleAnswer={handleAnswer}
          setPendingInput={setPendingInput}
          onFinish={handleFinish}
          onBack={handleContinue}
        />
      )}
      {screen === 'result' && activeStageId && lastResult && (
        <GameResult
          stage={getStageById(activeStageId)}
          nextStage={nextStage}
          result={lastResult}
          onRetry={handleRetry}
          onNextStage={handleNextStage}
          onContinue={handleContinue}
          character={character}
        />
      )}
      {screen === 'champion' && (
        <ChampionScreen
          character={character}
          totalStars={totalStars}
          maxStars={maxStars}
          onFinish={() => setScreen('map')}
        />
      )}
    </div>
  )
}
