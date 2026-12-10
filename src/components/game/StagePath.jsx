import { useMemo, useState, useEffect, useRef } from 'react'
import { stages } from '../../stages'
import { useFocusMode } from '../../context/FocusModeContext'
import ModeSwitch from '../shared/ModeSwitch'
import StageNode from './StageNode'
import Character from './Character'

// Climbing trail from bottom (Stage 1: Meadow) up to top (Stage 8: Royal Castle)
const MAP_WIDTH = 400
const MAP_HEIGHT = 1180

const NODE_COORDS = [
  { x: 118, y: 1035 }, // 1. Pradera Verde
  { x: 282, y: 915 },  // 2. Cielo de Nubes
  { x: 115, y: 795 },  // 3. Isla de Cristal
  { x: 285, y: 675 },  // 4. Desierto Dorado
  { x: 115, y: 555 },  // 5. Templo del Rayo
  { x: 285, y: 435 },  // 6. Galaxia Neón
  { x: 122, y: 315 },  // 7. Volcán de Fuego
  { x: 270, y: 195 },  // 8. Castillo Real
]

const SUMMIT = { x: 200, y: 80 }

function buildBezierPath(points) {
  if (points.length === 0) return ''
  let d = `M ${points[0].x} ${points[0].y}`
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1]
    const curr = points[i]
    const midY = (prev.y + curr.y) / 2
    d += ` C ${prev.x} ${midY}, ${curr.x} ${midY}, ${curr.x} ${curr.y}`
  }
  return d
}

function getStatus(stage, progress, isStageUnlocked, currentStageId) {
  if (progress[stage.id]?.completed) return 'completed'
  if (stage.id === currentStageId) return 'current'
  if (isStageUnlocked(stage.id)) return 'available'
  return 'locked'
}

export default function StagePath({
  progress,
  isStageUnlocked,
  currentStageId,
  allCompleted,
  totalStars = 0,
  maxStars = 24,
  onSelectStage,
  onBack,
  onReset,
  character,
}) {
  const { isFun } = useFocusMode()
  const [tooltipStage, setTooltipStage] = useState(null)
  const scrollContainerRef = useRef(null)
  const currentNodeRef = useRef(null)

  const currentIdx = Math.max(0, stages.findIndex(s => s.id === currentStageId))
  const currentStage = stages[currentIdx] || stages[0]
  const completedCount = stages.filter(s => progress[s.id]?.completed).length

  const fullPathD = useMemo(() => buildBezierPath([...NODE_COORDS, SUMMIT]), [])

  const completedPathD = useMemo(() => {
    const endIdx = allCompleted ? NODE_COORDS.length : Math.min(currentIdx + 1, NODE_COORDS.length)
    const slice = allCompleted ? [...NODE_COORDS, SUMMIT] : NODE_COORDS.slice(0, endIdx)
    return buildBezierPath(slice)
  }, [currentIdx, allCompleted])

  const bgStars = useMemo(() => {
    return Array.from({ length: 34 }, (_, i) => ({
      left: `${(i * 17 + 5) % 94}%`,
      top: `${(i * 13 + 3) % 52}%`,
      size: i % 3 === 0 ? 3 : 2,
      delay: `${(i % 6) * 0.65}s`,
      duration: `${2 + (i % 4) * 0.8}s`,
    }))
  }, [])

  // Auto-scroll active stage into view in Fun mode
  useEffect(() => {
    if (!isFun) return
    const timer = setTimeout(() => {
      currentNodeRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 80)
    return () => clearTimeout(timer)
  }, [isFun, currentStageId])

  const confirmReset = () => {
    if (window.confirm('¿Reiniciar todo el progreso de la campaña?\n\nLas estrellas y retos completados se perderán.')) {
      onReset()
    }
  }

  return (
    <div
      className={`h-full w-full flex flex-col relative overflow-hidden ${
        isFun ? 'text-white' : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* Top HUD */}
      <header
        className={`relative z-30 px-3 sm:px-6 py-2.5 sm:py-3 shrink-0 ${
          isFun
            ? 'bg-slate-950/70 backdrop-blur-md border-b border-white/10'
            : 'bg-white border-b border-slate-200'
        }`}
      >
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={onBack}
              aria-label="Volver"
              className={`p-2 rounded-xl transition-colors shrink-0 ${
                isFun ? 'bg-white/15 hover:bg-white/25 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M19 12H5" /><polyline points="12 19 5 12 12 5" />
              </svg>
            </button>

            <div className={`px-2.5 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-black flex items-center gap-1.5 shrink-0 ${
              isFun ? 'bg-amber-400/20 text-amber-300 border border-amber-300/30' : 'bg-amber-50 text-amber-800 border border-amber-200'
            }`}>
              <span>⭐</span>
              <span>{totalStars}/{maxStars}</span>
            </div>

            <div className={`hidden sm:flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold ${
              isFun ? 'bg-white/10 text-indigo-100' : 'bg-slate-100 text-slate-600'
            }`}>
              <span>{completedCount}/{stages.length} retos</span>
              <span className={`w-16 h-1.5 rounded-full overflow-hidden ${isFun ? 'bg-white/15' : 'bg-slate-200'}`}>
                <span
                  className="block h-full bg-emerald-400 rounded-full transition-all"
                  style={{ width: `${(completedCount / stages.length) * 100}%` }}
                />
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <ModeSwitch compact tone={isFun ? 'dark' : 'light'} />
            <button
              type="button"
              onClick={confirmReset}
              title="Reiniciar progreso"
              aria-label="Reiniciar progreso"
              className={`p-2 rounded-xl transition-colors ${
                isFun ? 'bg-white/10 hover:bg-rose-500/30 text-white/80' : 'bg-slate-100 hover:bg-rose-50 text-slate-500 hover:text-rose-600'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                <path d="M3 3v5h5" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Main Map Area */}
      {isFun ? (
        <>
          <div
            ref={scrollContainerRef}
            className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden relative"
            style={{
              background: 'linear-gradient(180deg, #170d36 0%, #3b1c7a 22%, #6d28d9 40%, #0284c7 65%, #10b981 88%, #065f46 100%)',
            }}
          >
            <div className="relative w-full max-w-2xl mx-auto" style={{ height: `${MAP_HEIGHT}px` }}>
              {/* Twinkling cosmos stars at the top half */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
                {bgStars.map((st, i) => (
                  <span
                    key={i}
                    className="absolute rounded-full bg-white animate-pulse"
                    style={{
                      left: st.left,
                      top: st.top,
                      width: st.size,
                      height: st.size,
                      opacity: 0.65,
                      animationDelay: st.delay,
                      animationDuration: st.duration,
                    }}
                  />
                ))}

                {/* Decorative clouds & planets */}
                <div className="absolute top-[24%] left-[6%] w-20 h-20 rounded-full bg-fuchsia-400/20 blur-xl" />
                <div className="absolute top-[37%] right-[8%] w-16 h-16 rounded-full bg-amber-300/25 blur-lg" />
                <div className="absolute top-[52%] left-[8%] text-3xl sm:text-4xl opacity-45 animate-float">☁️</div>
                <div className="absolute top-[60%] right-[8%] text-3xl sm:text-4xl opacity-45 animate-float" style={{ animationDelay: '1.2s' }}>☁️</div>
                <div className="absolute top-[74%] right-[10%] text-2xl sm:text-3xl opacity-55">🌴</div>
                <div className="absolute top-[84%] left-[8%] text-2xl sm:text-3xl opacity-55">🌲</div>
                <div className="absolute bottom-6 left-[12%] text-2xl sm:text-3xl opacity-60">🌻</div>
                <div className="absolute bottom-5 right-[14%] text-2xl sm:text-3xl opacity-60">🌿</div>

                {/* Rolling meadow hills at bottom */}
                <svg
                  viewBox="0 0 400 120"
                  preserveAspectRatio="none"
                  className="absolute bottom-0 left-0 w-full h-28 opacity-45"
                >
                  <path d="M0 70 Q 100 20 210 65 T 400 50 L 400 120 L 0 120 Z" fill="#047857" />
                  <path d="M0 90 Q 140 50 280 85 T 400 75 L 400 120 L 0 120 Z" fill="#064e3b" />
                </svg>
              </div>

              {/* Smooth Bezier Trail SVG */}
              <svg
                viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full pointer-events-none"
              >
                <defs>
                  <linearGradient id="completedTrailGrad" x1="0" y1="1" x2="0" y2="0">
                    <stop offset="0%" stopColor="#34d399" />
                    <stop offset="50%" stopColor="#fbbf24" />
                    <stop offset="100%" stopColor="#fde047" />
                  </linearGradient>
                </defs>
                {/* Road outer shadow */}
                <path d={fullPathD} stroke="rgba(15,23,42,0.38)" strokeWidth="28" fill="none" strokeLinecap="round" />
                {/* Road base */}
                <path d={fullPathD} stroke="rgba(255,255,255,0.22)" strokeWidth="18" fill="none" strokeLinecap="round" />
                {/* Completed glowing trail */}
                {completedPathD && (
                  <path d={completedPathD} stroke="url(#completedTrailGrad)" strokeWidth="14" fill="none" strokeLinecap="round" opacity="0.85" />
                )}
                {/* Dashed center line */}
                <path d={fullPathD} stroke="rgba(255,255,255,0.55)" strokeWidth="3" fill="none" strokeLinecap="round" strokeDasharray="8 10" />
              </svg>

              {/* Golden Summit Castle */}
              <div
                className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10 pointer-events-none"
                style={{ left: `${(SUMMIT.x / MAP_WIDTH) * 100}%`, top: `${SUMMIT.y}px` }}
              >
                <div className="relative flex flex-col items-center">
                  <span className="text-4xl sm:text-5xl drop-shadow-[0_0_16px_rgba(253,224,71,0.75)] animate-float">
                    🏰
                  </span>
                  <span className="mt-1 px-3 py-0.5 rounded-full bg-amber-400 text-slate-900 font-fun font-black text-xs tracking-wide shadow-lg border border-amber-200">
                    {allCompleted ? '🏆 ¡CONQUISTADO!' : '👑 META FINAL'}
                  </span>
                </div>
              </div>

              {/* Interactive Stage Nodes */}
              {stages.map((stage, i) => {
                const coord = NODE_COORDS[i]
                const status = getStatus(stage, progress, isStageUnlocked, currentStageId)
                const isCurrent = stage.id === currentStageId && !allCompleted
                const isUnlocked = status !== 'locked'
                const stars = progress[stage.id]?.stars ?? (status === 'completed' ? 1 : 0)
                const leftPct = (coord.x / MAP_WIDTH) * 100
                const isLeftNode = leftPct < 50

                return (
                  <div
                    key={stage.id}
                    className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
                    style={{ left: `${leftPct}%`, top: `${coord.y}px` }}
                  >
                    <div className="relative flex items-center justify-center">
                      <StageNode
                        stage={stage}
                        num={i + 1}
                        stars={stars}
                        status={status}
                        isCurrent={isCurrent}
                        isUnlocked={isUnlocked}
                        onClick={() => onSelectStage(stage.id)}
                        onLockedClick={() => setTooltipStage(stage)}
                        nodeRef={isCurrent || (allCompleted && i === stages.length - 1) ? currentNodeRef : undefined}
                      />

                      {/* Live Mascot next to active stage */}
                      {isCurrent && (
                        <div
                          className={`absolute top-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none ${
                            isLeftNode ? 'left-[calc(100%+12px)]' : 'right-[calc(100%+12px)]'
                          }`}
                        >
                          <div className="mb-1 px-2.5 py-0.5 rounded-full bg-white text-slate-900 text-[11px] font-black shadow-md whitespace-nowrap animate-bounce-soft">
                            ¡A por este!
                          </div>
                          <Character mood="happy" size="md" variant={character} />
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Bottom Quick-Play Dock */}
          <footer className="relative z-30 px-3 sm:px-6 py-3 bg-slate-950/85 backdrop-blur-md border-t border-white/15 shrink-0">
            <div className="max-w-2xl mx-auto flex items-center gap-3">
              {!allCompleted ? (
                <button
                  type="button"
                  onClick={() => onSelectStage(currentStage.id)}
                  style={{
                    background: `linear-gradient(135deg, ${currentStage.theme.to}, ${currentStage.theme.from})`,
                    borderBottomColor: currentStage.theme.dark,
                  }}
                  className="w-full py-3 sm:py-3.5 px-4 rounded-2xl border-b-4 active:border-b-0 active:translate-y-[2px] font-fun font-black text-base sm:text-lg text-white shadow-xl flex items-center justify-between gap-3 transition-all hover:brightness-105"
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <span className="text-2xl shrink-0">{currentStage.icon}</span>
                    <span className="truncate">
                      Reto {currentIdx + 1}: {currentStage.name}
                    </span>
                  </span>
                  <span className="bg-white/20 px-3 py-1 rounded-xl text-xs sm:text-sm font-black shrink-0">
                    JUGAR ▶
                  </span>
                </button>
              ) : (
                <div className="w-full flex items-center justify-between gap-3 bg-amber-400/15 border border-amber-300/40 rounded-2xl px-4 py-2.5">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-2xl">🏆</span>
                    <div className="min-w-0">
                      <div className="font-fun font-black text-sm sm:text-base text-amber-200 truncate">
                        ¡Campaña completada!
                      </div>
                      <div className="text-xs text-indigo-200 truncate">
                        Toca cualquier reto del mapa para mejorar tus estrellas
                      </div>
                    </div>
                  </div>
                  <Character mood="celebrate" size="sm" variant={character} />
                </div>
              )}
            </div>
          </footer>
        </>
      ) : (
        /* Modo Serio: clean, calm, distraction-free grid */
        <div className="flex-1 min-h-0 overflow-y-auto px-4 sm:px-6 py-5">
          <div className="max-w-4xl mx-auto">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">Plan de retos</h2>
              <span className="text-xs sm:text-sm font-semibold text-slate-500">
                {completedCount}/{stages.length} completados
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {stages.map((stage, i) => {
                const status = getStatus(stage, progress, isStageUnlocked, currentStageId)
                const isUnlocked = status !== 'locked'
                const stars = progress[stage.id]?.stars ?? (status === 'completed' ? 1 : 0)

                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => (isUnlocked ? onSelectStage(stage.id) : setTooltipStage(stage))}
                    className={`rounded-2xl p-4 border text-left transition-all flex flex-col justify-between gap-2 ${
                      status === 'completed'
                        ? 'bg-emerald-50/60 border-emerald-300 hover:border-emerald-400'
                        : status === 'current'
                          ? 'bg-white border-2 border-indigo-600 shadow-sm'
                          : isUnlocked
                            ? 'bg-white border-slate-200 hover:border-slate-300'
                            : 'bg-slate-100 border-slate-200 opacity-65'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                        Reto {i + 1}
                      </span>
                      {status === 'locked' ? (
                        <span className="text-sm">🔒</span>
                      ) : status === 'completed' ? (
                        <span className="text-xs font-black text-amber-500">
                          {'★'.repeat(Math.max(1, stars))}{'☆'.repeat(3 - Math.max(1, stars))}
                        </span>
                      ) : (
                        <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700">
                          Disponible
                        </span>
                      )}
                    </div>
                    <div>
                      <div className="text-base font-black text-slate-900">{stage.name}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{stage.description}</div>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      )}

      {/* Tooltip for locked stage */}
      {tooltipStage && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm"
          onClick={() => setTooltipStage(null)}
        >
          <div
            className={`rounded-3xl p-6 w-full max-w-xs shadow-2xl border ${
              isFun ? 'bg-slate-900 border-white/15 text-white' : 'bg-white border-slate-200 text-slate-900'
            }`}
            onClick={e => e.stopPropagation()}
          >
            <div className="text-center mb-3">
              <div className="text-3xl mb-1">🔒</div>
              <div className="text-2xl mb-1">{tooltipStage.icon}</div>
              <h3 className={`text-lg font-black ${isFun ? 'font-fun' : ''}`}>{tooltipStage.name}</h3>
              {isFun && tooltipStage.theme && (
                <p className="text-xs text-indigo-300 font-bold mt-0.5">{tooltipStage.theme.worldName}</p>
              )}
            </div>
            <div className={`rounded-2xl px-3.5 py-2.5 text-xs mb-3 leading-relaxed ${
              isFun ? 'bg-white/10 text-slate-200' : 'bg-slate-100 text-slate-700'
            }`}>
              {tooltipStage.description}
            </div>
            <p className={`text-xs text-center mb-4 ${isFun ? 'text-indigo-200' : 'text-slate-500'}`}>
              Supera el reto anterior para desbloquear este mundo.
            </p>
            <button
              type="button"
              onClick={() => setTooltipStage(null)}
              className={`w-full rounded-xl py-2.5 text-sm font-bold transition-colors ${
                isFun ? 'bg-indigo-500 hover:bg-indigo-400 text-white' : 'bg-slate-900 hover:bg-slate-800 text-white'
              }`}
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
