import type { AcuPoint } from '../data/points';
import { SafetyBadge } from './SafetyBadge';

interface PointListProps {
  points: AcuPoint[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  compareIds: string[];
  onToggleCompare: (id: string) => void;
}

export function PointList({ points, selectedId, onSelect, compareIds, onToggleCompare }: PointListProps) {
  if (points.length === 0) {
    return (
      <div className="p-6 text-center text-sm text-muted">
        <p>No points match your search or filters.</p>
      </div>
    );
  }

  return (
    <ul role="listbox" aria-label="Acupuncture points" className="divide-y divide-border">
      {points.map((point) => {
        const isSelected = point.id === selectedId;
        const isCompared = compareIds.includes(point.id);
        const canCompare = compareIds.length < 3 || isCompared;

        return (
          <li key={point.id} role="option" aria-selected={isSelected}>
            <div
              className={`group flex items-start gap-3 px-4 py-3 cursor-pointer transition-colors ${
                isSelected
                  ? 'bg-ink-blue/6 border-l-2 border-l-ink-blue'
                  : 'hover:bg-parchment-dark border-l-2 border-l-transparent'
              }`}
              onClick={() => onSelect(point.id)}
              onKeyDown={(e) => e.key === 'Enter' && onSelect(point.id)}
              tabIndex={0}
              aria-label={`${point.id} — ${point.pinyin} (${point.chinese}), ${point.meridian} meridian`}
            >
              <div className="shrink-0 pt-0.5">
                <span className="font-mono text-sm font-semibold text-ink-red">{point.id}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span className="text-sm font-medium text-charcoal">{point.pinyin}</span>
                  <span className="text-sm text-muted">{point.chinese}</span>
                </div>
                <p className="text-xs text-muted mt-0.5 truncate">{point.meridian} · {point.bodyRegion}</p>
                <div className="mt-1.5 flex items-center gap-2">
                  <SafetyBadge level={point.safetyLevel} showLabel={false} />
                </div>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (canCompare) onToggleCompare(point.id);
                }}
                disabled={!canCompare}
                className={`shrink-0 text-xs px-1.5 py-0.5 rounded border transition-colors focus:outline-none focus:ring-1 focus:ring-ink-blue/30 ${
                  isCompared
                    ? 'bg-ink-blue/10 text-ink-blue border-ink-blue/30'
                    : canCompare
                    ? 'text-muted border-border hover:border-ink-blue/30 hover:text-ink-blue'
                    : 'text-border border-border cursor-not-allowed opacity-50'
                }`}
                aria-label={isCompared ? `Remove ${point.id} from comparison` : `Add ${point.id} to comparison`}
                title={
                  isCompared
                    ? 'Remove from comparison'
                    : canCompare
                    ? 'Add to comparison'
                    : 'Comparison limit reached (max 3)'
                }
              >
                {isCompared ? '−' : '+'}
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
