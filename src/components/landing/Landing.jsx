import { useState, useEffect } from 'react'
import { useFocusMode } from '../../context/FocusModeContext'
import { useStageProgress } from '../../hooks/useStageProgress'
import { stages } from '../../stages'
import ModeSwitch from '../shared/ModeSwitch'
import FloatingBackground from '../shared/FloatingBackground'
import Character from '../game/Character'
import CharacterPicker from './CharacterPicker'

const TEXT = 'Fun Multis'

export default function Landing({ username, character, onUsernameChange, onCharacterChange, onSelectMode }) {
  const { isFun } = useFocusMode()
  const { progress, totalStars, maxStars } = useStageProgress()
  const [animate, setAnimate] = useState(true)
  const [showContent, setShowContent] = useState(false)
  const [showPicker, setShowPicker] = useState(false)
  const [nameInput, setNameInput] = useState('')

  const completedStages = stages.filter(s => progress[s.id]?.completed).length

  useEffect(() => {
    const returning = sessionStorage.getItem('returningFromMode') === 'true'
    if (returning) {
      sessionStorage.removeItem('returningFromMode')
      setAnimate(false)
      setShowContent(true)
    } else {
      const lastDelay = (TEXT.length - 1) * 0.08
      const timer = setTimeout(() => setShowContent(true), (lastDelay + 0.5) * 1000 + 120)
      return () => clearTimeout(timer)
    }
  }, [])

  const handleNavigate = (mode) => {
    sessionStorage.setItem('returningFromMode', 'true')
    onSelectMode(mode)
  }

  const submitName = () => {
    if (nameInput.trim()) {
      onUsernameChange(nameInput.trim())
      setNameInput('')
    }
  }

  return (
    <div
      className={`h-full w-full flex flex-col relative overflow-hidden transition-colors duration-300 ${
        isFun ? 'text-white' : 'bg-slate-50 text-slate-900'
      }`}
      style={
        isFun
          ? { background: 'linear-gradient(155deg, #1e1b4b 0%, #3730a3 45%, #4f46e5 80%, #312e81 100%)' }
          : undefined
      }
    >
      <FloatingBackground variant={isFun ? 'hero' : 'light'} />

      {/* Top bar */}
      <header className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 pt-3 sm:pt-5 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          {isFun && (
            <button
              type="button"
              onClick={() => setShowPicker(true)}
              className="flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 rounded-full pl-1.5 pr-3 py-1 transition-all active:scale-95"
              title="Cambiar compañero"
            >
              <Character mood="idle" size="sm" variant={character} />
              <span className="text-xs sm:text-sm font-bold truncate max-w-[110px] sm:max-w-[160px]">
                {username || 'Elegir avatar'}
              </span>
            </button>
          )}
          {!isFun && username && (
            <div className="flex items-center gap-1.5 bg-white border border-slate-200 rounded-full px-3 py-1 shadow-sm">
              <span className="text-xs sm:text-sm font-bold text-slate-700 truncate max-w-[130px] sm:max-w-[180px]">
                {username}
              </span>
              <button
                type="button"
                onClick={() => onUsernameChange('')}
                className="text-slate-400 hover:text-slate-700 text-xs"
                title="Cambiar nombre"
              >
                ✏️
              </button>
            </div>
          )}
        </div>

        <ModeSwitch tone={isFun ? 'dark' : 'light'} />
      </header>

      {/* Main center area */}
      <main className="relative z-10 flex-1 min-h-0 overflow-y-auto flex flex-col items-center justify-center px-4 sm:px-8 py-4">
        <div className="w-full max-w-4xl mx-auto flex flex-col items-center">
          {/* Title & Mascot */}
          <div className="text-center mb-4 sm:mb-6">
            {isFun ? (
              <div className="flex flex-wrap justify-center gap-x-1">
                {TEXT.split('').map((ch, i) => (
                  <span
                    key={i}
                    className={`inline-block font-fun text-4xl sm:text-6xl md:text-7xl font-bold text-white drop-shadow-lg ${ch === ' ' ? 'w-3 sm:w-5' : ''}`}
                    style={animate ? { animation: `letterIn 0.55s ease-out ${i * 0.08}s both` } : {}}
                  >
                    {ch === ' ' ? '\u00A0' : ch}
                  </span>
                ))}
              </div>
            ) : (
              <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
                Tablas de Multiplicar
              </h1>
            )}
            <p className={`mt-1.5 text-xs sm:text-base font-semibold ${isFun ? 'text-indigo-200' : 'text-slate-500'}`}>
              {isFun
                ? 'Aprende jugando, consigue estrellas y supera todos los retos'
                : 'Modo estudio concentrado · Sin distracciones'}
            </p>
          </div>

          {showContent && (
            <div
              className="w-full flex flex-col items-center gap-4 sm:gap-6"
              style={isFun ? { animation: 'fadeUp 0.55s ease-out both' } : undefined}
            >
              {/* Name input or greeting bar */}
              <div className="w-full max-w-md text-center">
                {!username ? (
                  <div className={`rounded-2xl p-3 sm:p-4 ${isFun ? 'bg-white/10 backdrop-blur-md border border-white/20' : 'bg-white border border-slate-200 shadow-sm'}`}>
                    <p className={`text-xs sm:text-sm font-bold mb-2 ${isFun ? 'text-indigo-100' : 'text-slate-600'}`}>
                      ¿Cómo te llamas?
                    </p>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        maxLength={20}
                        value={nameInput}
                        onChange={(e) => setNameInput(e.target.value)}
                        onKeyDown={(e) => { if (e.key === 'Enter') submitName() }}
                        placeholder="Escribe tu nombre..."
                        className={`flex-1 rounded-xl px-3 py-2 text-sm font-semibold outline-none transition-colors ${
                          isFun
                            ? 'bg-white/15 border border-white/25 text-white placeholder:text-indigo-200/60 focus:border-amber-300'
                            : 'bg-slate-50 border border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-indigo-500'
                        }`}
                      />
                      <button
                        type="button"
                        onClick={submitName}
                        className={`px-4 py-2 rounded-xl font-bold text-sm transition-all active:scale-95 ${
                          isFun
                            ? 'bg-amber-400 hover:bg-amber-300 text-slate-900'
                            : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                        }`}
                      >
                        OK
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-center gap-2 text-sm sm:text-base">
                    <span className={isFun ? 'text-indigo-200' : 'text-slate-500'}>
                      ¡Hola, <strong className={isFun ? 'text-white' : 'text-slate-900'}>{username}</strong>!
                    </span>
                    <button
                      type="button"
                      onClick={() => onUsernameChange('')}
                      className={`text-xs px-2 py-0.5 rounded-full transition-colors ${
                        isFun ? 'bg-white/10 text-indigo-200 hover:bg-white/20' : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
                      }`}
                      title="Cambiar nombre"
                    >
                      ✏️
                    </button>
                    {isFun && (
                      <button
                        type="button"
                        onClick={() => setShowPicker(true)}
                        className="text-xs px-2 py-0.5 rounded-full bg-white/10 text-indigo-200 hover:bg-white/20 transition-colors"
                        title="Cambiar personaje"
                      >
                        🎨 Avatar
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* Mode Cards Grid */}
              <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-5">
                {/* Repaso */}
                <button
                  type="button"
                  onClick={() => handleNavigate('repaso')}
                  className={`group rounded-3xl p-4 sm:p-6 flex sm:flex-col items-center sm:justify-between gap-4 sm:gap-3 text-left sm:text-center transition-all ${
                    isFun
                      ? 'bg-white/12 hover:bg-white/18 backdrop-blur-md border-2 border-white/25 border-b-[5px] active:border-b-2 active:translate-y-[3px] shadow-xl'
                      : 'bg-white hover:bg-slate-50 border border-slate-200 hover:border-emerald-400 shadow-sm active:scale-[0.99]'
                  }`}
                >
                  <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center text-2xl sm:text-3xl shrink-0 shadow-md ${
                    isFun ? 'bg-gradient-to-br from-emerald-400 to-teal-500' : 'bg-emerald-50 border border-emerald-200'
                  }`}>
                    📖
                  </div>
                  <div className="flex-1 min-w-0">
                    <h2 className={`font-black text-base sm:text-xl ${isFun ? 'font-fun text-white' : 'text-slate-900'}`}>
                      Repaso
                    </h2>
                    <p className={`text-xs sm:text-sm mt-0.5 ${isFun ? 'text-indigo-100/85' : 'text-slate-500'}`}>
                      Estudia cada tabla y oculta resultados
                    </p>
                  </div>
                  <span className={`text-xs font-bold px-3.5 py-1.5 rounded-full shrink-0 ${
                    isFun ? 'bg-emerald-500 text-white shadow' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  }`}>
                    Ver →
                  </span>
                </button>

                {/* Training */}
                <button
                  type="button"
                  onClick={() => handleNavigate('training')}
                  className={`group rounded-3xl p-4 sm:p-6 flex sm:flex-col items-center sm:justify-between gap-4 sm:gap-3 text-left sm:text-center transition-all ${
                    isFun
                      ? 'bg-white/12 hover:bg-white/18 backdrop-blur-md border-2 border-white/25 border-b-[5px] active:border-b-2 active:translate-y-[3px] shadow-xl'
                      : 'bg-white hover:bg-slate-50 border border-slate-200 hover:border-indigo-400 shadow-sm active:scale-[0.99]'
                  }`}
                >
                  <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center text-2xl sm:text-3xl shrink-0 shadow-md ${
                    isFun ? 'bg-gradient-to-br from-sky-400 to-indigo-500' : 'bg-indigo-50 border border-indigo-200'
                  }`}>
                    📚
                  </div>
                  <div className="flex-1 min-w-0">
                    <h2 className={`font-black text-base sm:text-xl ${isFun ? 'font-fun text-white' : 'text-slate-900'}`}>
                      Training
                    </h2>
                    <p className={`text-xs sm:text-sm mt-0.5 ${isFun ? 'text-indigo-100/85' : 'text-slate-500'}`}>
                      Practica a tu ritmo y mejora tu récord
                    </p>
                  </div>
                  <span className={`text-xs font-bold px-3.5 py-1.5 rounded-full shrink-0 ${
                    isFun ? 'bg-sky-500 text-white shadow' : 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                  }`}>
                    Practicar →
                  </span>
                </button>

                {/* Game */}
                <button
                  type="button"
                  onClick={() => handleNavigate('game')}
                  className={`group rounded-3xl p-4 sm:p-6 flex sm:flex-col items-center sm:justify-between gap-4 sm:gap-3 text-left sm:text-center transition-all ${
                    isFun
                      ? 'bg-white/12 hover:bg-white/18 backdrop-blur-md border-2 border-amber-300/40 border-b-[5px] active:border-b-2 active:translate-y-[3px] shadow-xl'
                      : 'bg-white hover:bg-slate-50 border border-slate-200 hover:border-amber-400 shadow-sm active:scale-[0.99]'
                  }`}
                >
                  <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center text-2xl sm:text-3xl shrink-0 shadow-md ${
                    isFun ? 'bg-gradient-to-br from-amber-400 to-orange-500' : 'bg-amber-50 border border-amber-200'
                  }`}>
                    🎮
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center sm:justify-center gap-2">
                      <h2 className={`font-black text-base sm:text-xl ${isFun ? 'font-fun text-white' : 'text-slate-900'}`}>
                        Campaña
                      </h2>
                      <span className={`text-[11px] font-extrabold px-2 py-0.5 rounded-full ${
                        isFun ? 'bg-amber-400/25 text-amber-200' : 'bg-amber-100 text-amber-800'
                      }`}>
                        ⭐ {totalStars}/{maxStars}
                      </span>
                    </div>
                    <p className={`text-xs sm:text-sm mt-0.5 ${isFun ? 'text-indigo-100/85' : 'text-slate-500'}`}>
                      {completedStages}/{stages.length} retos superados
                    </p>
                  </div>
                  <span className={`text-xs font-bold px-3.5 py-1.5 rounded-full shrink-0 ${
                    isFun ? 'bg-orange-500 text-white shadow' : 'bg-amber-50 text-amber-800 border border-amber-200'
                  }`}>
                    Jugar →
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {showPicker && (
        <CharacterPicker
          current={character}
          onSelect={onCharacterChange}
          onClose={() => setShowPicker(false)}
        />
      )}

      <style>{`
        @keyframes letterIn {
          0% { opacity: 0; transform: translateY(30px) scale(0.7); filter: blur(6px); }
          55% { transform: translateY(-5px) scale(1.06); filter: blur(0); }
          100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
        }
        @keyframes fadeUp {
          0% { opacity: 0; transform: translateY(16px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}
