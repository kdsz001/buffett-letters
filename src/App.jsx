import { useState, useMemo } from 'react'
import letters from './data/letters'
import Timeline from './components/Timeline'
import LetterCard from './components/LetterCard'
import ThemeFilter from './components/ThemeFilter'
import Header from './components/Header'
import Footer from './components/Footer'

function App() {
  const [selectedYear, setSelectedYear] = useState(null)
  const [selectedThemes, setSelectedThemes] = useState([])
  const [searchQuery, setSearchQuery] = useState('')

  const allThemes = useMemo(() => {
    const themes = new Set()
    letters.forEach(l => l.themes.forEach(t => themes.add(t)))
    return Array.from(themes).sort()
  }, [])

  const filteredLetters = useMemo(() => {
    let result = letters
    if (selectedYear) {
      result = result.filter(l => l.year === selectedYear)
    }
    if (selectedThemes.length > 0) {
      result = result.filter(l => l.themes.some(t => selectedThemes.includes(t)))
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      result = result.filter(l =>
        l.summary.toLowerCase().includes(q) ||
        l.keyPoints.some(k => k.toLowerCase().includes(q)) ||
        l.highlights.some(h => h.toLowerCase().includes(q)) ||
        l.themes.some(t => t.toLowerCase().includes(q))
      )
    }
    return result
  }, [selectedYear, selectedThemes, searchQuery])

  const toggleTheme = (theme) => {
    setSelectedThemes(prev =>
      prev.includes(theme) ? prev.filter(t => t !== theme) : [...prev, theme]
    )
  }

  const clearFilters = () => {
    setSelectedYear(null)
    setSelectedThemes([])
    setSearchQuery('')
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg)]">
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Timeline */}
        <Timeline
          letters={letters}
          selectedYear={selectedYear}
          onSelectYear={(y) => setSelectedYear(y === selectedYear ? null : y)}
        />

        {/* Theme Filter */}
        <ThemeFilter
          themes={allThemes}
          selectedThemes={selectedThemes}
          toggleTheme={toggleTheme}
        />

        {/* Active filters */}
        {(selectedYear || selectedThemes.length > 0 || searchQuery) && (
          <div className="flex items-center gap-2 mb-6 flex-wrap">
            <span className="text-sm text-[var(--color-text-light)]">筛选条件：</span>
            {selectedYear && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-[var(--color-accent)] text-white text-sm rounded-full">
                {selectedYear}年
                <button onClick={() => setSelectedYear(null)} className="ml-1 hover:opacity-70">×</button>
              </span>
            )}
            {selectedThemes.map(t => (
              <span key={t} className="inline-flex items-center gap-1 px-3 py-1 bg-[var(--color-secondary)] text-white text-sm rounded-full">
                {t}
                <button onClick={() => toggleTheme(t)} className="ml-1 hover:opacity-70">×</button>
              </span>
            ))}
            {searchQuery && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-gray-500 text-white text-sm rounded-full">
                "{searchQuery}"
                <button onClick={() => setSearchQuery('')} className="ml-1 hover:opacity-70">×</button>
              </span>
            )}
            <button onClick={clearFilters} className="text-sm text-[var(--color-accent)] hover:underline ml-2">
              清除全部
            </button>
          </div>
        )}

        {/* Results count */}
        <p className="text-sm text-[var(--color-text-light)] mb-6">
          共 {filteredLetters.length} 封股东信
        </p>

        {/* Letter Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredLetters.map(letter => (
            <LetterCard key={letter.year} letter={letter} />
          ))}
        </div>

        {filteredLetters.length === 0 && (
          <div className="text-center py-20 text-[var(--color-text-light)]">
            <p className="text-xl mb-2">没有找到匹配的股东信</p>
            <button onClick={clearFilters} className="text-[var(--color-accent)] hover:underline">
              清除筛选条件
            </button>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}

export default App
