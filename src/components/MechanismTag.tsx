interface MechanismTagProps {
  mechanism: string;
}

export function MechanismTag({ mechanism }: MechanismTagProps) {
  return (
    <span className="inline-block text-xs bg-ink-blue/8 text-ink-blue border border-ink-blue/15 rounded px-2 py-1 leading-snug">
      {mechanism}
    </span>
  );
}
