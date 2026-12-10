import { useFocusMode } from '../../context/FocusModeContext'

export default function Numpad({ onInput, disabled = false }) {
  const { isFun } = useFocusMode()
  const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9]

  const numKeyCls = isFun
    ? 'bg-white hover:bg-indigo-50 text-indigo-900 border-2 border-indigo-200 border-b-[4px] active:border-b-2 active:translate-y-[2px] font-fun'
    : 'bg-white hover:bg-slate-50 active:bg-slate-200 text-slate-800 border border-slate-300 shadow-sm'

  return (
    <div className="grid grid-cols-3 gap-2 sm:gap-2.5 w-full max-w-md mx-auto">
      {nums.map(n => (
        <button
          key={n}
          type="button"
          disabled={disabled}
          onClick={() => onInput(String(n))}
          className={`${numKeyCls} text-[clamp(20px,5.2vw,28px)] sm:text-[30px] font-bold py-2 sm:py-3.5 rounded-xl sm:rounded-2xl transition-all disabled:opacity-60`}
        >
          {n}
        </button>
      ))}
      <button
        type="button"
        disabled={disabled}
        onClick={() => onInput('del')}
        aria-label="Borrar"
        className={`py-2 sm:py-3.5 rounded-xl sm:rounded-2xl flex items-center justify-center transition-all disabled:opacity-60 ${
          isFun
            ? 'bg-rose-100 hover:bg-rose-200 text-rose-600 border-2 border-rose-200 border-b-[4px] active:border-b-2 active:translate-y-[2px]'
            : 'bg-slate-100 hover:bg-slate-200 active:bg-slate-300 text-slate-700 border border-slate-300'
        }`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
          <path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z" />
          <line x1="18" y1="9" x2="12" y2="15" />
          <line x1="12" y1="9" x2="18" y2="15" />
        </svg>
      </button>
      <button
        type="button"
        disabled={disabled}
        onClick={() => onInput('0')}
        className={`${numKeyCls} text-[clamp(20px,5.2vw,28px)] sm:text-[30px] font-bold py-2 sm:py-3.5 rounded-xl sm:rounded-2xl transition-all disabled:opacity-60`}
      >
        0
      </button>
      <button
        type="button"
        disabled={disabled}
        onClick={() => onInput('ok')}
        className={`py-2 sm:py-3.5 rounded-xl sm:rounded-2xl font-black text-base sm:text-xl transition-all disabled:opacity-60 ${
          isFun
            ? 'bg-emerald-500 hover:bg-emerald-400 text-white border-2 border-emerald-600 border-b-[4px] active:border-b-2 active:translate-y-[2px] shadow-md font-fun'
            : 'bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white shadow-sm'
        }`}
      >
        OK
      </button>
    </div>
  )
}
