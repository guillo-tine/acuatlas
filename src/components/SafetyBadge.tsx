import type { SafetyLevel } from '../data/points';

interface SafetyBadgeProps {
  level: SafetyLevel;
  showLabel?: boolean;
}

const SAFETY_CONFIG: Record<SafetyLevel, { bg: string; text: string; border: string; icon: string }> = {
  Standard: {
    bg: 'bg-slate-100',
    text: 'text-slate-600',
    border: 'border-slate-200',
    icon: '○',
  },
  Caution: {
    bg: 'bg-amber-50',
    text: 'text-amber-700',
    border: 'border-amber-200',
    icon: '△',
  },
  'High Caution': {
    bg: 'bg-red-50',
    text: 'text-red-700',
    border: 'border-red-200',
    icon: '▲',
  },
};

export function SafetyBadge({ level, showLabel = true }: SafetyBadgeProps) {
  const config = SAFETY_CONFIG[level];
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-medium px-2 py-1 rounded border ${config.bg} ${config.text} ${config.border}`}
      aria-label={`Safety level: ${level}`}
    >
      <span aria-hidden="true">{config.icon}</span>
      {showLabel && level}
    </span>
  );
}
