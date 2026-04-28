interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchBar({ value, onChange, placeholder = 'Search points, pinyin, meridians…' }: SearchBarProps) {
  return (
    <div className="relative">
      <label htmlFor="point-search" className="sr-only">Search acupuncture points</label>
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted text-sm pointer-events-none" aria-hidden="true">
        ⌕
      </span>
      <input
        id="point-search"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-9 pr-4 py-2.5 text-sm bg-white border border-border rounded-lg text-charcoal placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-ink-blue/30 focus:border-ink-blue/40 transition-colors"
        aria-label="Search acupuncture points"
        autoComplete="off"
        spellCheck={false}
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-charcoal transition-colors text-sm"
          aria-label="Clear search"
        >
          ×
        </button>
      )}
    </div>
  );
}
