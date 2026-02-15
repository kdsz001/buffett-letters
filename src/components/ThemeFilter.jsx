export default function ThemeFilter({ themes, selectedThemes, toggleTheme }) {
  return (
    <div className="mb-6">
      <h2 className="text-sm font-semibold text-[var(--color-text-light)] uppercase tracking-wider mb-3">
        主题标签 Themes
      </h2>
      <div className="flex flex-wrap gap-2">
        {themes.map(theme => (
          <button
            key={theme}
            onClick={() => toggleTheme(theme)}
            className={`
              px-3 py-1 text-xs rounded-full transition-all border
              ${selectedThemes.includes(theme)
                ? 'bg-[var(--color-secondary)] text-white border-[var(--color-secondary)]'
                : 'bg-white text-[var(--color-text-light)] border-gray-200 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]'
              }
            `}
          >
            {theme}
          </button>
        ))}
      </div>
    </div>
  )
}
