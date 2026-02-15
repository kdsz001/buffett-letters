import { useState } from 'react'

export default function LetterCard({ letter }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* Header */}
      <div className="bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] px-6 py-4">
        <div className="flex items-baseline justify-between">
          <span className="text-[var(--color-accent)] text-3xl font-bold">{letter.year}</span>
          <span className="text-gray-300 text-sm">{letter.title}</span>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-5">
        {/* Summary */}
        <p className="text-[var(--color-text)] text-sm leading-relaxed mb-4">
          {letter.summary}
        </p>

        {/* Highlights (quotes) */}
        <div className="mb-4">
          {letter.highlights.map((h, i) => (
            <blockquote key={i} className="border-l-3 border-[var(--color-accent)] pl-3 py-1 mb-2 text-sm italic text-[var(--color-text-light)]">
              "{h}"
            </blockquote>
          ))}
        </div>

        {/* Themes */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {letter.themes.map(t => (
            <span key={t} className="px-2 py-0.5 bg-[var(--color-accent)]/10 text-[var(--color-accent)] text-xs rounded-full">
              {t}
            </span>
          ))}
        </div>

        {/* Expandable key points */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-sm text-[var(--color-accent)] hover:underline flex items-center gap-1"
        >
          {expanded ? '收起' : '查看核心观点'}
          <svg className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {expanded && (
          <ul className="mt-3 space-y-2">
            {letter.keyPoints.map((point, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-[var(--color-text)]">
                <span className="text-[var(--color-accent)] mt-0.5 flex-shrink-0">●</span>
                {point}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
