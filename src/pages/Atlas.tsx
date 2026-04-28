import { useState, useMemo } from 'react';
import { POINTS, type AcuPoint, type EvidenceLevel } from '../data/points';
import { SearchBar } from '../components/SearchBar';
import { FilterPanel, type FilterState } from '../components/FilterPanel';
import { PointList } from '../components/PointList';
import { PointDetailCard } from '../components/PointDetailCard';
import { ComparePanel } from '../components/ComparePanel';
import { EvidenceLegend } from '../components/EvidenceBadge';

const INITIAL_FILTERS: FilterState = {
  meridian: '',
  bodyRegion: '',
  evidenceLevel: '',
  safetyLevel: '',
};

function matchesSearch(point: AcuPoint, query: string): boolean {
  if (!query.trim()) return true;
  const q = query.toLowerCase();
  return (
    point.id.toLowerCase().includes(q) ||
    point.pinyin.toLowerCase().includes(q) ||
    point.chinese.includes(q) ||
    point.meridian.toLowerCase().includes(q) ||
    point.bodyRegion.toLowerCase().includes(q) ||
    point.traditionalAssociations.some((a) => a.toLowerCase().includes(q)) ||
    point.anatomy.nearbyNerves.some((n) => n.toLowerCase().includes(q)) ||
    point.anatomy.nearbyMuscles.some((m) => m.toLowerCase().includes(q)) ||
    point.interpretationNote.toLowerCase().includes(q) ||
    point.tags.some((t) => t.toLowerCase().includes(q))
  );
}

export function AtlasPage() {
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);
  const [selectedId, setSelectedId] = useState<string | null>(POINTS[0]?.id ?? null);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [showCompare, setShowCompare] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const filteredPoints = useMemo(() => {
    return POINTS.filter((p) => {
      if (!matchesSearch(p, search)) return false;
      if (filters.meridian && p.meridian !== filters.meridian) return false;
      if (filters.bodyRegion && p.bodyRegion !== filters.bodyRegion) return false;
      if (filters.safetyLevel && p.safetyLevel !== filters.safetyLevel) return false;
      if (filters.evidenceLevel) {
        const hasLevel = p.evidence.some((e) => e.level === (filters.evidenceLevel as EvidenceLevel));
        if (!hasLevel) return false;
      }
      return true;
    });
  }, [search, filters]);

  const selectedPoint = POINTS.find((p) => p.id === selectedId);

  function handleToggleCompare(id: string) {
    setCompareIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length < 3 ? [...prev, id] : prev
    );
  }

  function handleRemoveCompare(id: string) {
    setCompareIds((prev) => prev.filter((x) => x !== id));
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      {/* Page header */}
      <div className="mb-6 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="font-serif text-3xl text-charcoal">Point Atlas</h1>
          <p className="text-sm text-muted mt-1">{POINTS.length} points · educational data only</p>
        </div>
        {compareIds.length > 0 && (
          <button
            onClick={() => setShowCompare(true)}
            className="flex items-center gap-2 px-4 py-2 bg-ink-blue text-white text-sm font-medium rounded-lg hover:bg-ink-blue-light transition-colors focus:outline-none focus:ring-2 focus:ring-ink-blue/40"
            aria-label={`Compare ${compareIds.length} selected points`}
          >
            Compare ({compareIds.length})
          </button>
        )}
      </div>

      <div className="flex gap-6">
        {/* Left panel */}
        <div className="w-72 shrink-0 space-y-3">
          <SearchBar value={search} onChange={setSearch} />

          {/* Filter toggle (mobile) */}
          <button
            className="w-full text-xs text-charcoal-light border border-border rounded px-3 py-1.5 hover:bg-parchment-dark transition-colors focus:outline-none focus:ring-1 focus:ring-ink-blue/30 text-left flex items-center justify-between"
            onClick={() => setShowFilters(!showFilters)}
            aria-expanded={showFilters}
          >
            <span>Filters</span>
            <span className="text-muted">{showFilters ? '▲' : '▼'}</span>
          </button>

          {showFilters && (
            <FilterPanel
              filters={filters}
              onChange={setFilters}
              onReset={() => setFilters(INITIAL_FILTERS)}
            />
          )}

          <div className="hidden xl:block">
            <FilterPanel
              filters={filters}
              onChange={setFilters}
              onReset={() => setFilters(INITIAL_FILTERS)}
            />
          </div>

          <div className="border border-border rounded-lg bg-white overflow-hidden">
            <div className="px-4 py-2 border-b border-border bg-parchment-dark">
              <p className="text-xs text-muted">
                {filteredPoints.length} of {POINTS.length} points
                {compareIds.length > 0 && ` · ${compareIds.length} in compare`}
              </p>
            </div>
            <div className="overflow-y-auto max-h-[60vh]">
              <PointList
                points={filteredPoints}
                selectedId={selectedId}
                onSelect={setSelectedId}
                compareIds={compareIds}
                onToggleCompare={handleToggleCompare}
              />
            </div>
          </div>

          <div className="hidden xl:block">
            <EvidenceLegend />
          </div>
        </div>

        {/* Right panel */}
        <div className="flex-1 min-w-0">
          {selectedPoint ? (
            <div className="bg-white border border-border rounded-xl p-6 overflow-y-auto max-h-[80vh]">
              <PointDetailCard point={selectedPoint} />
            </div>
          ) : (
            <div className="bg-parchment-dark border border-border rounded-xl p-12 text-center">
              <p className="text-muted text-sm">Select a point from the list to view its profile.</p>
            </div>
          )}
        </div>
      </div>

      {/* Compare panel */}
      {showCompare && (
        <ComparePanel
          compareIds={compareIds}
          onRemove={handleRemoveCompare}
          onClose={() => setShowCompare(false)}
        />
      )}
    </div>
  );
}
