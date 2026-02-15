import { useRef } from 'react'

export default function Timeline({ letters, selectedYear, onSelectYear }) {
  const ref = useRef(null)

  const decades = []
  for (let d = 1970; d <= 2020; d += 10) {
    decades.push(d)
  }

  return (
    <div className="mb-8">
      <h2 className="text-sm font-semibold text-[var(--color-text-light)] uppercase tracking-wider mb-3">
        时间轴 Timeline
      </h2>
      <div ref={ref} className="overflow-x-auto pb-2 -mx-4 px-4 scrollbar-thin">
        <div className="flex gap-1 min-w-max">
          {letters.map(l => (
            <button
              key={l.year}
              onClick={() => onSelectYear(l.year)}
              className={`
                px-2.5 py-1.5 text-xs rounded-md transition-all whitespace-nowrap
                ${selectedYear === l.year
                  ? 'bg-[var(--color-accent)] text-white font-bold shadow-md scale-110'
                  : 'bg-white text-[var(--color-text)] hover:bg-[var(--color-accent-light)] hover:text-[var(--color-primary)]'
                }
              `}
            >
              {l.year}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
