import { CHARACTERS } from '../../characters'
import { useFocusMode } from '../../context/FocusModeContext'
import Character from '../game/Character'

export default function CharacterPicker({ current, onSelect, onClose }) {
  const { isFun } = useFocusMode()

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 sm:p-6" onClick={onClose}>
      <div
        className={`rounded-3xl p-5 sm:p-7 w-full max-w-lg border shadow-2xl max-h-[90dvh] flex flex-col ${
          isFun
            ? 'bg-slate-900 border-white/15 text-white'
            : 'bg-white border-slate-200 text-slate-900'
        }`}
        onClick={e => e.stopPropagation()}
      >
        <div className="text-center mb-4 shrink-0">
          <h3 className={`font-black text-xl sm:text-2xl ${isFun ? 'font-fun' : ''}`}>
            Elige tu compañero 3D
          </h3>
          <p className={`text-xs sm:text-sm mt-0.5 ${isFun ? 'text-indigo-200/80' : 'text-slate-500'}`}>
            Cada personaje te animará en tus partidas
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 overflow-y-auto py-1 pr-0.5">
          {CHARACTERS.map(ch => {
            const selected = ch.id === current
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => { onSelect(ch.id); onClose() }}
                className={`relative flex flex-col items-center gap-1.5 p-3.5 rounded-2xl border-2 transition-all active:scale-95 ${
                  selected
                    ? isFun
                      ? 'border-amber-400 bg-indigo-500/25 shadow-[0_0_24px_rgba(251,191,36,0.25)]'
                      : 'border-indigo-600 bg-indigo-50 shadow-sm'
                    : isFun
                      ? 'border-white/10 bg-white/5 hover:bg-white/10'
                      : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                }`}
              >
                {selected && (
                  <span className={`absolute top-2 right-2 text-[10px] font-black px-1.5 py-0.5 rounded-full ${
                    isFun ? 'bg-amber-400 text-slate-900' : 'bg-indigo-600 text-white'
                  }`}>
                    ✓
                  </span>
                )}
                <Character
                  variant={ch.id}
                  mood={selected ? 'happy' : 'idle'}
                  size="md"
                />
                <span className={`text-sm font-black mt-0.5 ${
                  selected
                    ? isFun ? 'text-white' : 'text-indigo-700'
                    : isFun ? 'text-slate-200' : 'text-slate-700'
                }`}>
                  {ch.name}
                </span>
                <span className={`text-[11px] font-semibold leading-tight text-center ${
                  isFun ? 'text-indigo-200/75' : 'text-slate-500'
                }`}>
                  {ch.tagline}
                </span>
              </button>
            )
          })}
        </div>

        <button
          type="button"
          onClick={onClose}
          className={`w-full mt-4 py-2.5 rounded-xl text-sm font-bold transition-colors shrink-0 ${
            isFun
              ? 'bg-white/10 text-slate-300 hover:bg-white/15'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          Cerrar
        </button>
      </div>
    </div>
  )
}
