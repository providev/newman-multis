import { useFocusMode } from '../../context/FocusModeContext'

export default function AnswerReviewModal({ questions, answers, onClose }) {
  const { isFun } = useFocusMode()
  const items = questions.map((q, i) => ({
    question: q,
    record: answers?.[i] ?? null,
  }))

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 sm:p-8" onClick={onClose}>
      <div
        className={`rounded-3xl w-full max-w-2xl max-h-[85dvh] shadow-2xl flex flex-col border ${
          isFun
            ? 'bg-slate-900 border-white/15 text-white'
            : 'bg-white border-slate-200 text-slate-900'
        }`}
        onClick={e => e.stopPropagation()}
      >
        <div className={`flex items-center justify-between p-4 sm:p-6 border-b shrink-0 ${isFun ? 'border-white/10' : 'border-slate-200'}`}>
          <h2 className={`text-lg sm:text-2xl font-black ${isFun ? 'font-fun' : ''}`}>Revisión de respuestas</h2>
          <button
            onClick={onClose}
            aria-label="Cerrar"
            className={`transition-colors p-1.5 rounded-lg ${isFun ? 'text-slate-400 hover:text-white hover:bg-white/10' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="overflow-y-auto p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {items.map(({ question, record }, i) => {
            const isCorrect = record?.isCorrect ?? false
            const hasAnswer = record !== null

            return (
              <div
                key={i}
                className={`flex items-center gap-3 p-3 rounded-2xl border ${
                  isCorrect
                    ? isFun
                      ? 'bg-emerald-500/10 border-emerald-500/20'
                      : 'bg-emerald-50 border-emerald-200'
                    : isFun
                      ? 'bg-rose-500/10 border-rose-500/20'
                      : 'bg-rose-50 border-rose-200'
                }`}
              >
                {isCorrect ? (
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-emerald-500 shrink-0">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-rose-500 shrink-0">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                )}

                <div className="flex items-center gap-2 flex-wrap min-w-0">
                  <span className="text-sm sm:text-base font-bold whitespace-nowrap">
                    {question.table} × {question.multiplier}
                  </span>
                  <span className="opacity-50 text-xs sm:text-sm font-mono">=</span>
                  {isCorrect ? (
                    <span className="text-emerald-500 font-bold text-sm sm:text-base font-mono">{question.answer}</span>
                  ) : hasAnswer ? (
                    <>
                      <span className="text-rose-500 font-bold text-sm sm:text-base font-mono line-through">{record.userAnswer ?? '—'}</span>
                      <span className="opacity-50 text-xs">→</span>
                      <span className="text-emerald-500 font-bold text-sm sm:text-base font-mono">{question.answer}</span>
                    </>
                  ) : (
                    <span className="text-rose-500 font-bold text-sm sm:text-base font-mono">— ({question.answer})</span>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
