export default function StageNode({
  stage,
  num,
  stars = 0,
  status,
  isCurrent,
  isUnlocked,
  onClick,
  onLockedClick,
  nodeRef,
}) {
  const theme = stage.theme || {
    from: '#4f46e5',
    to: '#6366f1',
    accent: '#818cf8',
    dark: '#312e81',
  }

  const isCompleted = status === 'completed'
  const isLocked = status === 'locked'

  const circleStyle = isLocked
    ? {
        background: 'linear-gradient(145deg, #475569, #334155)',
        borderColor: '#64748b',
        boxShadow: '0 6px 0 #1e293b, 0 10px 20px rgba(0,0,0,0.35)',
      }
    : isCompleted
      ? {
          background: `linear-gradient(145deg, #22c55e, #15803d)`,
          borderColor: '#fde047',
          boxShadow: '0 6px 0 #14532d, 0 12px 24px rgba(34,197,94,0.38)',
        }
      : {
          background: `linear-gradient(145deg, ${theme.to}, ${theme.from})`,
          borderColor: isCurrent ? '#fde047' : theme.accent,
          boxShadow: isCurrent
            ? `0 7px 0 ${theme.dark}, 0 0 28px ${theme.accent}`
            : `0 6px 0 ${theme.dark}, 0 10px 22px rgba(0,0,0,0.35)`,
        }

  return (
    <div ref={nodeRef} className="relative flex flex-col items-center select-none">
      {/* Pulsing halo behind current stage */}
      {isCurrent && (
        <span
          className="absolute -top-2 w-20 h-20 sm:w-24 sm:h-24 rounded-full animate-ping pointer-events-none opacity-45"
          style={{ backgroundColor: theme.accent }}
        />
      )}

      {/* Chunky 3D Medallion */}
      <button
        type="button"
        onClick={isUnlocked ? onClick : onLockedClick}
        aria-label={`Reto ${num}: ${stage.name}`}
        style={circleStyle}
        className={`relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-full border-[3.5px] flex flex-col items-center justify-center transition-transform active:translate-y-1 focus:outline-none ${
          isLocked ? 'opacity-80 cursor-pointer' : 'hover:scale-105 cursor-pointer'
        }`}
      >
        {/* Gloss highlight */}
        <span className="absolute top-1.5 left-3 right-3 h-3 rounded-full bg-white/30 pointer-events-none" />

        {/* Stage number badge */}
        <span
          className={`absolute -top-2 -left-1.5 w-6 h-6 sm:w-7 sm:h-7 rounded-full text-[11px] sm:text-xs font-black flex items-center justify-center border-2 shadow ${
            isLocked
              ? 'bg-slate-700 border-slate-500 text-slate-300'
              : isCompleted
                ? 'bg-amber-400 border-white text-slate-900'
                : 'bg-white border-indigo-200 text-slate-900'
          }`}
        >
          {isCompleted ? '✓' : num}
        </span>

        {isLocked ? (
          <span className="text-xl sm:text-2xl opacity-85">🔒</span>
        ) : (
          <span className="text-2xl sm:text-3xl drop-shadow-sm leading-none">{stage.icon}</span>
        )}
      </button>

      {/* 3-Star Slots */}
      {!isLocked && (
        <div className="relative z-10 flex items-center gap-0.5 mt-1 bg-slate-950/65 backdrop-blur-sm px-2 py-0.5 rounded-full border border-white/15">
          {[1, 2, 3].map(n => (
            <span
              key={n}
              className={`text-xs sm:text-sm leading-none ${
                n <= stars ? 'text-amber-300 drop-shadow' : 'text-white/25'
              }`}
            >
              ★
            </span>
          ))}
        </div>
      )}

      {/* Stage Name Pill */}
      <button
        type="button"
        onClick={isUnlocked ? onClick : onLockedClick}
        className={`relative z-10 mt-1 px-2.5 py-0.5 rounded-xl text-[11px] sm:text-xs font-extrabold tracking-tight whitespace-nowrap shadow-md border transition-colors ${
          isLocked
            ? 'bg-slate-900/75 text-slate-400 border-slate-700/70'
            : isCurrent
              ? 'bg-amber-400 text-slate-900 border-amber-200 shadow-amber-500/30'
              : 'bg-slate-950/80 text-white border-white/20 hover:bg-slate-900'
        }`}
      >
        {stage.name}
      </button>
    </div>
  )
}
