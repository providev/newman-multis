export default function ProgressBar({ current, max }) {
  const isLow = current <= 3
  return (
    <div className="w-full max-w-[200px] sm:max-w-xs bg-slate-200 h-2 sm:h-3 rounded-full mt-2 sm:mt-4 overflow-hidden">
      <div
        className={`h-full w-full rounded-full ${isLow ? 'bg-red-500' : 'bg-orange-400'}`}
        style={{
          transformOrigin: 'left center',
          animation: `progress-shrink ${max}s linear forwards`,
        }}
      />
    </div>
  )
}
