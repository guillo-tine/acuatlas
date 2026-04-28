import { MERIDIANS, BODY_REGIONS, EVIDENCE_LEVELS, type EvidenceLevel } from '../data/points';

export interface FilterState {
  meridian: string;
  bodyRegion: string;
  evidenceLevel: EvidenceLevel | '';
  safetyLevel: string;
}

interface FilterPanelProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  onReset: () => void;
}

export function FilterPanel({ filters, onChange, onReset }: FilterPanelProps) {
  const hasActiveFilters = filters.meridian || filters.bodyRegion || filters.evidenceLevel || filters.safetyLevel;

  return (
    <div className="space-y-4 p-4 bg-parchment-dark border border-border rounded-lg">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold text-muted uppercase tracking-widest">Filters</h3>
        {hasActiveFilters && (
          <button
            onClick={onReset}
            className="text-xs text-ink-red hover:underline focus:outline-none focus:underline"
            aria-label="Reset all filters"
          >
            Reset
          </button>
        )}
      </div>

      <div className="space-y-3">
        <div>
          <label htmlFor="filter-meridian" className="block text-xs text-charcoal-light mb-1">Meridian</label>
          <select
            id="filter-meridian"
            value={filters.meridian}
            onChange={(e) => onChange({ ...filters, meridian: e.target.value })}
            className="w-full text-xs bg-white border border-border rounded px-2 py-1.5 text-charcoal focus:outline-none focus:ring-1 focus:ring-ink-blue/30"
          >
            <option value="">All meridians</option>
            {MERIDIANS.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-region" className="block text-xs text-charcoal-light mb-1">Body Region</label>
          <select
            id="filter-region"
            value={filters.bodyRegion}
            onChange={(e) => onChange({ ...filters, bodyRegion: e.target.value })}
            className="w-full text-xs bg-white border border-border rounded px-2 py-1.5 text-charcoal focus:outline-none focus:ring-1 focus:ring-ink-blue/30"
          >
            <option value="">All regions</option>
            {BODY_REGIONS.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-evidence" className="block text-xs text-charcoal-light mb-1">Evidence Level</label>
          <select
            id="filter-evidence"
            value={filters.evidenceLevel}
            onChange={(e) => onChange({ ...filters, evidenceLevel: e.target.value as EvidenceLevel | '' })}
            className="w-full text-xs bg-white border border-border rounded px-2 py-1.5 text-charcoal focus:outline-none focus:ring-1 focus:ring-ink-blue/30"
          >
            <option value="">All levels</option>
            {EVIDENCE_LEVELS.map((l) => (
              <option key={l} value={l}>Level {l}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-safety" className="block text-xs text-charcoal-light mb-1">Safety Flag</label>
          <select
            id="filter-safety"
            value={filters.safetyLevel}
            onChange={(e) => onChange({ ...filters, safetyLevel: e.target.value })}
            className="w-full text-xs bg-white border border-border rounded px-2 py-1.5 text-charcoal focus:outline-none focus:ring-1 focus:ring-ink-blue/30"
          >
            <option value="">All</option>
            <option value="Standard">Standard</option>
            <option value="Caution">Caution</option>
            <option value="High Caution">High Caution</option>
          </select>
        </div>
      </div>
    </div>
  );
}
