export default function Header({ searchQuery, setSearchQuery }) {
  return (
    <header className="bg-[var(--color-primary)] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold mb-3 tracking-tight">
          巴菲特致股东信
        </h1>
        <p className="text-[var(--color-accent-light)] text-lg mb-2">
          Warren Buffett's Letters to Shareholders
        </p>
        <p className="text-gray-400 text-sm mb-8">
          1977 — 2025 · 投资智慧精华
        </p>
        <div className="max-w-md mx-auto relative">
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="搜索关键词、主题、观点..."
            className="w-full px-5 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-[var(--color-accent)] focus:bg-white/15 transition-all"
          />
          <svg className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>
    </header>
  )
}
