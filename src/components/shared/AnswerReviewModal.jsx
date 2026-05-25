export default function AnswerReviewModal({ questions, answers, onClose }) {
  const answerMap = {}
  for (const a of answers) {
    const q = a.question
    const key = `${q.table}x${q.multiplier}`
    if (!answerMap[key]) answerMap[key] = a
  }

  const items = questions.map(q => {
    const key = `${q.table}x${q.multiplier}`
    const record = answerMap[key] || null
    return { question: q, record }
  })

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 sm:p-8" onClick={onClose}>
      <div className="bg-slate-800 rounded-3xl w-full max-w-2xl max-h-full border border-white/10 shadow-2xl flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-white/10 shrink-0">
          <h2 className="text-white text-lg sm:text-2xl font-black">Revisión</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors p-1">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        <div className="overflow-y-auto p-4 sm:p-6 space-y-2">
          {items.map(({ question, record }, i) => {
            const isCorrect = record?.isCorrect ?? false
            const hasAnswer = record !== null

            return (
              <div key={i} className={`flex items-center gap-3 sm:gap-4 p-2 sm:p-2.5 rounded-xl sm:rounded-2xl ${isCorrect ? 'bg-green-500/10' : 'bg-red-500/10'}`}>
                {isCorrect ? (
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-green-400 shrink-0 w-5 h-5 sm:w-6 sm:h-6"><polyline points="20 6 9 17 4 12"/></svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-red-400 shrink-0 w-5 h-5 sm:w-6 sm:h-6"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                )}

                <div className="flex items-center gap-2 flex-wrap min-w-0">
                  <span className="text-white text-sm sm:text-base font-bold whitespace-nowrap">
                    {question.table} × {question.multiplier}
                  </span>
                  <span className="text-white/70 text-xs sm:text-sm font-mono">=</span>
                  {isCorrect ? (
                    <span className="text-green-400 font-bold text-sm sm:text-base font-mono">{question.answer}</span>
                  ) : hasAnswer ? (
                    <>
                      <span className="text-red-400 font-bold text-sm sm:text-base font-mono line-through">{record.userAnswer}</span>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-slate-500 shrink-0"><polyline points="9 18 15 12 9 6"/></svg>
                      <span className="text-green-400 font-bold text-sm sm:text-base font-mono">{question.answer}</span>
                    </>
                  ) : (
                    <span className="text-red-400 font-bold text-sm sm:text-base font-mono">—</span>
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
