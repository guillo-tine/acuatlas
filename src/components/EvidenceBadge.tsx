import type { EvidenceLevel } from '../data/points';

interface EvidenceBadgeProps {
  level: EvidenceLevel;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const LEVEL_CONFIG: Record<EvidenceLevel, { bg: string; text: string; border: string; label: string; symbol: string }> = {
  A: {
    bg: 'bg-evidence-a/10',
    text: 'text-evidence-a',
    border: 'border-evidence-a/30',
    label: 'Strong Evidence',
    symbol: 'A',
  },
  B: {
    bg: 'bg-evidence-b/10',
    text: 'text-evidence-b',
    border: 'border-evidence-b/30',
    label: 'Moderate Evidence',
    symbol: 'B',
  },
  C: {
    bg: 'bg-evidence-c/10',
    text: 'text-evidence-c',
    border: 'border-evidence-c/30',
    label: 'Mixed/Limited Evidence',
    symbol: 'C',
  },
  D: {
    bg: 'bg-evidence-d/10',
    text: 'text-evidence-d',
    border: 'border-evidence-d/30',
    label: 'Weak/Traditional Evidence',
    symbol: 'D',
  },
  X: {
    bg: 'bg-evidence-x/10',
    text: 'text-evidence-x',
    border: 'border-evidence-x/30',
    label: 'Safety Concern',
    symbol: 'X',
  },
};

export function EvidenceBadge({ level, showLabel = false, size = 'md' }: EvidenceBadgeProps) {
  const config = LEVEL_CONFIG[level];
  const sizeClasses = size === 'sm' ? 'text-xs px-1.5 py-0.5' : size === 'lg' ? 'text-sm px-3 py-1' : 'text-xs px-2 py-1';

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono font-semibold rounded border ${config.bg} ${config.text} ${config.border} ${sizeClasses}`}
      aria-label={`Evidence level ${level}: ${config.label}`}
      title={config.label}
    >
      <span className="font-bold">{config.symbol}</span>
      {showLabel && <span className="font-sans font-normal">{config.label}</span>}
    </span>
  );
}

export function EvidenceLegend() {
  return (
    <div className="space-y-2">
      <p className="text-xs font-semibold text-muted uppercase tracking-widest">Evidence Levels</p>
      {(Object.keys(LEVEL_CONFIG) as EvidenceLevel[]).map((level) => (
        <div key={level} className="flex items-center gap-3">
          <EvidenceBadge level={level} size="sm" />
          <span className="text-xs text-charcoal-light">{LEVEL_CONFIG[level].label}</span>
        </div>
      ))}
    </div>
  );
}
