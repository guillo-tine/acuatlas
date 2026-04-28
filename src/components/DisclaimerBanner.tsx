interface DisclaimerBannerProps {
  compact?: boolean;
}

export function DisclaimerBanner({ compact = false }: DisclaimerBannerProps) {
  if (compact) {
    return (
      <div className="border border-border rounded bg-parchment-dark px-4 py-2.5 flex items-start gap-3" role="note" aria-label="Educational disclaimer">
        <span className="text-muted text-sm mt-0.5 shrink-0" aria-hidden="true">⚠</span>
        <p className="text-xs text-charcoal-light leading-relaxed">
          <strong className="text-charcoal">Educational atlas only.</strong>{' '}
          Not medical advice. No needling instructions are provided. Acupuncture must only be performed by licensed professionals.
        </p>
      </div>
    );
  }

  return (
    <div
      className="border border-border-dark rounded-lg bg-parchment-dark p-5 space-y-2"
      role="note"
      aria-label="Educational disclaimer"
    >
      <div className="flex items-center gap-2">
        <span className="text-muted" aria-hidden="true">⚠</span>
        <h3 className="text-sm font-semibold text-charcoal tracking-wide uppercase">Scope and Disclaimer</h3>
      </div>
      <p className="text-sm text-charcoal-light leading-relaxed">
        This site does not provide medical advice, diagnosis, treatment recommendations, or needling instructions.
        All acupuncture must be performed by licensed professionals using sterile technique.
        This is an educational research project.
      </p>
    </div>
  );
}
