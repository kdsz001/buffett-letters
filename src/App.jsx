import { useState, useMemo, useRef, useEffect } from 'react'
import letters, { principles, eras, performanceData } from './data/letters'

// ============ HEADER ============
function Header({ onNavigate }) {
  return (
    <header className="bg-navy text-white">
      <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 text-center">
        <p className="text-gold tracking-[0.3em] uppercase text-sm mb-4">Warren Buffett</p>
        <h1 className="text-4xl md:text-6xl font-bold mb-4" style={{ fontFamily: 'Georgia, serif' }}>
          巴菲特致股东信
        </h1>
        <p className="text-xl md:text-2xl text-gold-light mb-2">1977 — 2025</p>
        <p className="text-warm-gray max-w-2xl mx-auto mt-6 text-lg leading-relaxed">
          近半个世纪的投资智慧，从一家濒临破产的纺织厂到全球最受尊敬的企业。
          <br />每一封信都是一堂关于商业、投资与人生的大师课。
        </p>
        <div className="flex gap-4 justify-center mt-8 flex-wrap">
          <button onClick={() => onNavigate('timeline')}
            className="px-6 py-3 bg-gold text-navy font-semibold rounded-lg hover:bg-gold-light transition cursor-pointer">
            📜 浏览时间线
          </button>
          <button onClick={() => onNavigate('principles')}
            className="px-6 py-3 border border-gold text-gold rounded-lg hover:bg-gold/10 transition cursor-pointer">
            💡 投资原则
          </button>
          <button onClick={() => onNavigate('stats')}
            className="px-6 py-3 border border-gold text-gold rounded-lg hover:bg-gold/10 transition cursor-pointer">
            📊 业绩对比
          </button>
        </div>
      </div>
    </header>
  )
}

// ============ ERA FILTER ============
function EraFilter({ selectedEra, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2 justify-center mb-8">
      <button
        onClick={() => onSelect('all')}
        className={`px-4 py-2 rounded-full text-sm font-medium transition cursor-pointer ${
          selectedEra === 'all' ? 'bg-navy text-white' : 'bg-white text-navy border border-gray-200 hover:border-gold'
        }`}>
        全部年份
      </button>
      {Object.entries(eras).map(([key, era]) => (
        <button
          key={key}
          onClick={() => onSelect(key)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition cursor-pointer ${
            selectedEra === key ? 'text-white' : 'bg-white text-navy border border-gray-200 hover:border-gold'
          }`}
          style={selectedEra === key ? { backgroundColor: era.color } : {}}>
          {era.name} ({era.range})
        </button>
      ))}
    </div>
  )
}

// ============ SEARCH ============
function SearchBar({ value, onChange }) {
  return (
    <div className="max-w-md mx-auto mb-8">
      <div className="relative">
        <input
          type="text"
          placeholder="搜索关键词：护城河、可口可乐、金融危机..."
          value={value}
          onChange={e => onChange(e.target.value)}
          className="w-full px-4 py-3 pl-10 bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-gold text-sm"
        />
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
      </div>
    </div>
  )
}

// ============ LETTER CARD ============
function LetterCard({ letter, index, isExpanded, onToggle }) {
  const isLeft = index % 2 === 0
  const eraColor = eras[letter.era]?.color || '#c9a96e'

  return (
    <div className={`relative flex items-start mb-12 md:mb-16 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
      {/* Timeline dot */}
      <div className="hidden md:block absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-2 border-white z-10"
        style={{ backgroundColor: eraColor, top: '24px' }} />

      {/* Mobile dot */}
      <div className="md:hidden absolute left-[20px] -translate-x-1/2 w-3 h-3 rounded-full border-2 border-white z-10"
        style={{ backgroundColor: eraColor, top: '24px' }} />

      {/* Spacer */}
      <div className="hidden md:block md:w-1/2" />

      {/* Card */}
      <div className={`ml-10 md:ml-0 md:w-1/2 ${isLeft ? 'md:pr-12' : 'md:pl-12'}`}>
        <div
          className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden cursor-pointer border border-gray-100"
          onClick={onToggle}>
          {/* Year badge */}
          <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-50">
            <span className="text-2xl md:text-3xl font-bold" style={{ color: eraColor }}>{letter.year}</span>
            <div className="flex-1">
              <h3 className="font-bold text-navy text-sm md:text-base">{letter.title}</h3>
              <div className="flex gap-3 text-xs text-warm-gray mt-1">
                <span>BRK: <strong className={parseFloat(letter.berkshireReturn) >= 0 ? 'text-green-600' : 'text-red-500'}>{letter.berkshireReturn}</strong></span>
                <span>S&P: <strong className={parseFloat(letter.sp500Return) >= 0 ? 'text-green-600' : 'text-red-500'}>{letter.sp500Return}</strong></span>
              </div>
            </div>
            <span className={`text-lg transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}>▾</span>
          </div>

          {/* Expanded content */}
          <div className={`transition-all duration-300 overflow-hidden ${isExpanded ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'}`}>
            <div className="px-5 py-4">
              {/* Quote */}
              <blockquote className="border-l-3 pl-4 italic text-warm-gray text-sm mb-4" style={{ borderColor: eraColor }}>
                "{letter.quote}"
              </blockquote>

              {/* Summary */}
              <p className="text-sm text-navy leading-relaxed mb-4">{letter.summary}</p>

              {/* Highlights */}
              <div className="space-y-1.5">
                {letter.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm">
                    <span style={{ color: eraColor }}>•</span>
                    <span className="text-navy-light">{h}</span>
                  </div>
                ))}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mt-4">
                {letter.keyTopics.map((topic, i) => (
                  <span key={i} className="px-2 py-0.5 text-xs rounded-full bg-cream text-warm-gray">
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ============ TIMELINE ============
function Timeline({ letters: filteredLetters }) {
  const [expandedYear, setExpandedYear] = useState(null)

  return (
    <div className="relative">
      <div className="timeline-line" />
      {filteredLetters.map((letter, index) => (
        <LetterCard
          key={letter.year}
          letter={letter}
          index={index}
          isExpanded={expandedYear === letter.year}
          onToggle={() => setExpandedYear(expandedYear === letter.year ? null : letter.year)}
        />
      ))}
    </div>
  )
}

// ============ PRINCIPLES ============
function Principles() {
  const [selected, setSelected] = useState(null)

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {principles.map(p => (
        <div
          key={p.id}
          className={`bg-white rounded-xl p-5 cursor-pointer transition-all duration-300 border ${
            selected === p.id ? 'border-gold shadow-lg scale-[1.02]' : 'border-gray-100 hover:border-gold-light hover:shadow-sm'
          }`}
          onClick={() => setSelected(selected === p.id ? null : p.id)}>
          <div className="text-3xl mb-3">{p.icon}</div>
          <h3 className="font-bold text-navy mb-1">{p.title}</h3>
          <p className="text-sm text-warm-gray">{p.description}</p>
          {selected === p.id && (
            <p className="text-sm text-navy mt-3 pt-3 border-t border-gray-100 leading-relaxed">{p.detail}</p>
          )}
        </div>
      ))}
    </div>
  )
}

// ============ PERFORMANCE CHART ============
function PerformanceChart() {
  const chartRef = useRef(null)
  const [hoveredYear, setHoveredYear] = useState(null)
  const data = performanceData

  // Simple bar chart
  const maxVal = 60
  const minVal = -40
  const range = maxVal - minVal

  return (
    <div className="bg-white rounded-xl p-4 md:p-6 border border-gray-100">
      <div className="flex items-center gap-4 mb-4 text-sm">
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-navy inline-block" /> 伯克希尔</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-gold inline-block" /> 标普500</span>
      </div>

      <div className="overflow-x-auto" ref={chartRef}>
        <div className="min-w-[1200px] h-[300px] relative flex items-end gap-[2px]">
          {/* Zero line */}
          <div className="absolute w-full border-t border-gray-300" style={{ bottom: `${(0 - minVal) / range * 100}%` }}>
            <span className="absolute -left-6 -top-2.5 text-xs text-gray-400">0%</span>
          </div>

          {data.map(d => {
            const brkH = Math.abs(d.berkshire) / range * 100
            const spH = Math.abs(d.sp500) / range * 100
            const brkBottom = d.berkshire >= 0 ? (0 - minVal) / range * 100 : (0 - minVal) / range * 100 - brkH
            const spBottom = d.sp500 >= 0 ? (0 - minVal) / range * 100 : (0 - minVal) / range * 100 - spH
            const isHovered = hoveredYear === d.year

            return (
              <div
                key={d.year}
                className="flex-1 relative group h-full"
                onMouseEnter={() => setHoveredYear(d.year)}
                onMouseLeave={() => setHoveredYear(null)}>
                {/* BRK bar */}
                <div
                  className="absolute w-[45%] left-[5%] rounded-t transition-opacity"
                  style={{
                    height: `${brkH}%`,
                    bottom: `${brkBottom}%`,
                    backgroundColor: '#1a2332',
                    opacity: isHovered ? 1 : 0.7
                  }} />
                {/* SP bar */}
                <div
                  className="absolute w-[45%] right-[5%] rounded-t transition-opacity"
                  style={{
                    height: `${spH}%`,
                    bottom: `${spBottom}%`,
                    backgroundColor: '#c9a96e',
                    opacity: isHovered ? 1 : 0.7
                  }} />
                {/* Year label */}
                {d.year % 5 === 0 && (
                  <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[10px] text-gray-400">
                    {d.year}
                  </span>
                )}
                {/* Tooltip */}
                {isHovered && (
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-navy text-white text-xs px-3 py-2 rounded-lg whitespace-nowrap z-20 shadow-lg">
                    <div className="font-bold mb-1">{d.year}年</div>
                    <div>BRK: <span className={d.berkshire >= 0 ? 'text-green-400' : 'text-red-400'}>{d.berkshire}%</span></div>
                    <div>S&P: <span className={d.sp500 >= 0 ? 'text-green-400' : 'text-red-400'}>{d.sp500}%</span></div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-6 border-t border-gray-100">
        <div className="text-center">
          <div className="text-2xl font-bold text-navy">19.9%</div>
          <div className="text-xs text-warm-gray">伯克希尔年化回报</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-gold">10.4%</div>
          <div className="text-xs text-warm-gray">标普500年化回报</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-navy">55,022倍</div>
          <div className="text-xs text-warm-gray">伯克希尔总回报 (1964-2024)</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-gold">390倍</div>
          <div className="text-xs text-warm-gray">标普500总回报 (1964-2024)</div>
        </div>
      </div>
    </div>
  )
}

// ============ FAMOUS QUOTES ============
function FamousQuotes() {
  const quotes = [
    { text: "在别人贪婪时恐惧，在别人恐惧时贪婪。", year: 1986 },
    { text: "以合理的价格买入优秀的企业，远比以便宜的价格买入平庸的企业好得多。", year: 1989 },
    { text: "只有退潮时，你才知道谁在裸泳。", year: 2000 },
    { text: "时间是优秀企业的朋友，是平庸企业的敌人。", year: 1995 },
    { text: "失去金钱我能理解，但失去声誉——哪怕是一丝一毫——我都绝不能容忍。", year: 1991 },
    { text: "不要做空美国。", year: 2020 },
  ]
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setIdx(i => (i + 1) % quotes.length), 6000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="bg-navy text-white rounded-xl p-8 md:p-12 text-center relative overflow-hidden">
      <div className="quote-mark absolute top-4 left-6">"</div>
      <div className="relative z-10">
        <p className="text-lg md:text-2xl italic leading-relaxed max-w-3xl mx-auto transition-all duration-500">
          {quotes[idx].text}
        </p>
        <p className="text-gold mt-4 text-sm">— 沃伦·巴菲特，{quotes[idx].year}年</p>
      </div>
      <div className="flex gap-2 justify-center mt-6">
        {quotes.map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            className={`w-2 h-2 rounded-full transition cursor-pointer ${i === idx ? 'bg-gold' : 'bg-white/30'}`}
          />
        ))}
      </div>
    </div>
  )
}

// ============ FOOTER ============
function Footer() {
  return (
    <footer className="bg-navy text-white/60 py-8 text-center text-sm">
      <p>数据来源：伯克希尔·哈撒韦官网、新浪财经、格隆汇、辛道义博客等公开资料</p>
      <p className="mt-1">本站仅供学习交流，不构成投资建议</p>
      <p className="mt-3 text-gold/60">Made with ❤️ for value investors</p>
    </footer>
  )
}

// ============ MAIN APP ============
function App() {
  const [selectedEra, setSelectedEra] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const timelineRef = useRef(null)
  const principlesRef = useRef(null)
  const statsRef = useRef(null)

  const filteredLetters = useMemo(() => {
    let result = letters
    if (selectedEra !== 'all') {
      result = result.filter(l => l.era === selectedEra)
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      result = result.filter(l =>
        l.title.toLowerCase().includes(q) ||
        l.summary.toLowerCase().includes(q) ||
        l.quote.toLowerCase().includes(q) ||
        l.keyTopics.some(t => t.toLowerCase().includes(q)) ||
        l.highlights.some(h => h.toLowerCase().includes(q)) ||
        String(l.year).includes(q)
      )
    }
    return result
  }, [selectedEra, searchQuery])

  const handleNavigate = (section) => {
    const ref = { timeline: timelineRef, principles: principlesRef, stats: statsRef }[section]
    ref?.current?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-cream">
      <Header onNavigate={handleNavigate} />

      {/* Famous Quotes */}
      <section className="max-w-6xl mx-auto px-4 -mt-8 relative z-10">
        <FamousQuotes />
      </section>

      {/* Principles */}
      <section ref={principlesRef} className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-navy mb-2">💡 巴菲特核心投资原则</h2>
        <p className="text-center text-warm-gray mb-8">近半世纪股东信中提炼的八大投资智慧</p>
        <Principles />
      </section>

      {/* Performance */}
      <section ref={statsRef} className="max-w-6xl mx-auto px-4 pb-16">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-navy mb-2">📊 伯克希尔 vs 标普500</h2>
        <p className="text-center text-warm-gray mb-8">1977-2024年度回报对比</p>
        <PerformanceChart />
      </section>

      {/* Timeline */}
      <section ref={timelineRef} className="max-w-6xl mx-auto px-4 pb-16">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-navy mb-2">📜 股东信时间线</h2>
        <p className="text-center text-warm-gray mb-8">点击卡片展开详细内容</p>

        <EraFilter selectedEra={selectedEra} onSelect={setSelectedEra} />
        <SearchBar value={searchQuery} onChange={setSearchQuery} />

        {filteredLetters.length === 0 ? (
          <div className="text-center py-16 text-warm-gray">
            <p className="text-4xl mb-4">🔍</p>
            <p>没有找到匹配的结果</p>
          </div>
        ) : (
          <Timeline letters={filteredLetters} />
        )}
      </section>

      <Footer />
    </div>
  )
}

export default App
