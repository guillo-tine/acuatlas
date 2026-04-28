import type { AcuPoint } from '../data/points';
import { EvidenceBadge } from './EvidenceBadge';
import { SafetyBadge } from './SafetyBadge';
import { POINTS } from '../data/points';

interface ComparePanelProps {
  compareIds: string[];
  onRemove: (id: string) => void;
  onClose: () => void;
}

export function ComparePanel({ compareIds, onRemove, onClose }: ComparePanelProps) {
  const points = compareIds.map((id) => POINTS.find((p) => p.id === id)).filter(Boolean) as AcuPoint[];

  if (points.length === 0) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-auto bg-charcoal/40"
      role="dialog"
      aria-modal="true"
      aria-label="Point comparison panel"
    >
      <div className="min-h-full flex items-start justify-center p-4 py-8">
        <div className="bg-parchment w-full max-w-5xl rounded-xl border border-border shadow-xl">
          <div className="flex items-center justify-between px-6 py-4 border-b border-border">
            <h2 className="font-serif text-xl text-charcoal">Point Comparison</h2>
            <button
              onClick={onClose}
              className="text-muted hover:text-charcoal text-xl transition-colors focus:outline-none focus:ring-2 focus:ring-ink-blue/30 rounded"
              aria-label="Close comparison"
            >
              ×
            </button>
          </div>

          <div className="p-6 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-xs font-semibold text-muted uppercase tracking-widest text-left py-2 pr-4 w-32">Attribute</th>
                  {points.map((p) => (
                    <th key={p.id} className="text-left py-2 px-3">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-ink-red font-bold">{p.id}</span>
                        <button
                          onClick={() => onRemove(p.id)}
                          className="text-muted hover:text-ink-red text-xs focus:outline-none"
                          aria-label={`Remove ${p.id} from comparison`}
                        >
                          ×
                        </button>
                      </div>
                      <div className="text-charcoal font-medium">{p.pinyin}</div>
                      <div className="text-muted text-xs">{p.chinese}</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                <tr>
                  <td className="text-xs text-muted py-3 pr-4 align-top font-medium">Meridian</td>
                  {points.map((p) => (
                    <td key={p.id} className="py-3 px-3 text-sm text-charcoal align-top">{p.meridian}</td>
                  ))}
                </tr>
                <tr>
                  <td className="text-xs text-muted py-3 pr-4 align-top font-medium">Body Region</td>
                  {points.map((p) => (
                    <td key={p.id} className="py-3 px-3 text-sm text-charcoal align-top">{p.bodyRegion}</td>
                  ))}
                </tr>
                <tr>
                  <td className="text-xs text-muted py-3 pr-4 align-top font-medium">Safety</td>
                  {points.map((p) => (
                    <td key={p.id} className="py-3 px-3 align-top">
                      <SafetyBadge level={p.safetyLevel} />
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="text-xs text-muted py-3 pr-4 align-top font-medium">Nearby Nerves</td>
                  {points.map((p) => (
                    <td key={p.id} className="py-3 px-3 text-xs text-charcoal-light align-top leading-relaxed">
                      {p.anatomy.nearbyNerves.join(', ') || '—'}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="text-xs text-muted py-3 pr-4 align-top font-medium">Nearby Muscles</td>
                  {points.map((p) => (
                    <td key={p.id} className="py-3 px-3 text-xs text-charcoal-light align-top leading-relaxed">
                      {p.anatomy.nearbyMuscles.join(', ') || '—'}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="text-xs text-muted py-3 pr-4 align-top font-medium">Traditional Associations</td>
                  {points.map((p) => (
                    <td key={p.id} className="py-3 px-3 align-top">
                      <div className="flex flex-wrap gap-1">
                        {p.traditionalAssociations.slice(0, 4).map((a) => (
                          <span key={a} className="text-xs bg-white border border-border rounded px-1.5 py-0.5">{a}</span>
                        ))}
                        {p.traditionalAssociations.length > 4 && (
                          <span className="text-xs text-muted">+{p.traditionalAssociations.length - 4} more</span>
                        )}
                      </div>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="text-xs text-muted py-3 pr-4 align-top font-medium">Evidence</td>
                  {points.map((p) => (
                    <td key={p.id} className="py-3 px-3 align-top space-y-2">
                      {p.evidence.map((ev, i) => (
                        <div key={i} className="flex items-center gap-2 flex-wrap">
                          <EvidenceBadge level={ev.level} size="sm" />
                          <span className="text-xs text-charcoal-light">{ev.condition}</span>
                        </div>
                      ))}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="text-xs text-muted py-3 pr-4 align-top font-medium">Mechanisms</td>
                  {points.map((p) => (
                    <td key={p.id} className="py-3 px-3 align-top">
                      <ul className="text-xs text-charcoal-light space-y-0.5">
                        {p.mechanisms.map((m) => (
                          <li key={m} className="flex gap-1">
                            <span className="text-muted shrink-0">—</span>
                            {m}
                          </li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
