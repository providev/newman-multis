import { useFocusMode } from '../../context/FocusModeContext'

const FUN_PALETTES = [
  'bg-sky-50 hover:bg-sky-100 border-sky-300 text-sky-900',
  'bg-violet-50 hover:bg-violet-100 border-violet-300 text-violet-900',
  'bg-amber-50 hover:bg-amber-100 border-amber-300 text-amber-900',
  'bg-emerald-50 hover:bg-emerald-100 border-emerald-300 text-emerald-900',
]

export default function OptionButtons({ options, onSelect, disabled = false }) {
  const { isFun } = useFocusMode()

  return (
    <div className="grid grid-cols-2 gap-2.5 sm:gap-4 w-full max-w-xl mx-auto">
      {options.map((opt, i) => (
        <button
          key={i}
          type="button"
          disabled={disabled}
          onClick={() => onSelect(opt)}
          className={`relative flex items-center justify-center rounded-2xl font-black transition-all disabled:opacity-60 ${
            isFun
              ? `${FUN_PALETTES[i % FUN_PALETTES.length]} border-2 border-b-[5px] active:border-b-2 active:translate-y-[3px] shadow-sm py-3.5 sm:py-6 text-[clamp(22px,6vw,34px)] sm:text-[38px] font-fun`
              : 'bg-white hover:bg-slate-50 active:bg-slate-100 border-2 border-slate-200 hover:border-indigo-400 text-slate-800 py-3.5 sm:py-6 text-[clamp(22px,6vw,34px)] sm:text-[38px] shadow-sm'
          }`}
        >
          <span className="hidden sm:inline-flex items-center justify-center absolute top-2 left-2.5 text-[11px] font-bold opacity-40 px-1.5 py-0.5 rounded bg-black/5">
            {i + 1}
          </span>
          {opt}
        </button>
      ))}
    </div>
  )
}
