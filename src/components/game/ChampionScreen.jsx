import { useMemo } from 'react'
import { useFocusMode } from '../../context/FocusModeContext'
import Character from './Character'
import Fireworks from './Fireworks'

export default function ChampionScreen({ character, totalStars = 0, maxStars = 24, onFinish }) {
  const { isFun } = useFocusMode()

  const stars = useMemo(() => {
    return Array.from({ length: 16 }, (_, i) => ({
      left: `${8 + ((i * 17) % 84)}%`,
      top: `${8 + ((i * 23) % 84)}%`,
      delay: `${(i % 5) * 0.45}s`,
      sx: `${-65 + ((i * 37) % 130)}px`,
      sy: `${-65 + ((i * 43) % 130)}px`,
    }))
  }, [])

  return (
    <div
      className={`h-full w-full flex flex-col items-center justify-center gap-4 text-center px-6 relative overflow-hidden ${
        isFun ? 'text-white' : 'bg-slate-50 text-slate-900'
      }`}
      style={
        isFun
          ? { background: 'linear-gradient(160deg, #4c1d95 0%, #6d28d9 45%, #b45309 100%)' }
          : undefined
      }
    >
      <style>{`
        @keyframes champion-glow {
          0%, 100% { text-shadow: 0 0 20px rgba(234,179,8,0.4), 0 0 60px rgba(234,179,8,0.15); transform: scale(1); }
          50% { text-shadow: 0 0 40px rgba(250,204,21,0.9), 0 0 80px rgba(234,179,8,0.4); transform: scale(1.04); }
        }
        @keyframes champion-stars {
          0% { transform: translate(0, 0) scale(0) rotate(0deg); opacity: 1; }
          100% { transform: translate(var(--sx), var(--sy)) scale(1.5) rotate(360deg); opacity: 0; }
        }
      `}</style>

      {isFun && (
        <>
          <div
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[160vmax] h-[160vmax] opacity-20 animate-spin-slow"
            style={{
              background:
                'repeating-conic-gradient(from 0deg, rgba(253,224,71,0.3) 0deg 15deg, transparent 15deg 30deg)',
            }}
            aria-hidden="true"
          />
          <Fireworks />
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {stars.map((st, i) => (
              <div
                key={i}
                className="absolute text-yellow-300 text-base"
                style={{
                  left: st.left,
                  top: st.top,
                  animation: `champion-stars 2s ease-out ${st.delay} infinite`,
                  '--sx': st.sx,
                  '--sy': st.sy,
                }}
              >
                ★
              </div>
            ))}
          </div>
        </>
      )}

      <div className="relative z-10 flex flex-col items-center gap-3 max-w-md">
        <div className={`text-5xl sm:text-6xl ${isFun ? 'animate-bounce-soft' : ''}`}>👑</div>
        {isFun && <Character mood="celebrate" size="lg" variant={character} />}
        <h1
          className={`text-3xl sm:text-5xl font-black ${
            isFun ? 'font-fun text-amber-300' : 'text-slate-900'
          }`}
          style={isFun ? { animation: 'champion-glow 2s ease-in-out infinite' } : undefined}
        >
          ¡CAMPEÓN DE MULTIS!
        </h1>
        <p className={`text-sm sm:text-base font-bold ${isFun ? 'text-indigo-100' : 'text-slate-600'}`}>
          Has conquistado todos los mundos de la campaña
        </p>

        <div className={`px-5 py-2.5 rounded-full font-black text-base sm:text-lg ${
          isFun
            ? 'bg-slate-950/40 border border-amber-300/40 text-amber-300'
            : 'bg-amber-50 border border-amber-200 text-amber-800'
        }`}>
          ⭐ {totalStars} / {maxStars} estrellas
        </div>

        <button
          type="button"
          onClick={onFinish}
          className={`mt-4 px-7 py-3.5 rounded-2xl font-black text-base sm:text-lg transition-all ${
            isFun
              ? 'bg-gradient-to-r from-amber-300 to-orange-400 text-slate-900 border-b-4 border-orange-600 active:border-b-0 active:translate-y-[2px] font-fun shadow-xl'
              : 'bg-slate-900 hover:bg-slate-800 text-white'
          }`}
        >
          Volver al mapa
        </button>
      </div>
    </div>
  )
}
