import { EVIDENCE_MAP } from '../data/evidenceMap';
import { EvidenceBadge, EvidenceLegend } from '../components/EvidenceBadge';
import { DisclaimerBanner } from '../components/DisclaimerBanner';

export function EvidenceMapPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div>
        <p className="text-xs font-semibold text-muted uppercase tracking-widest">AcuAtlas</p>
        <h1 className="font-serif text-4xl text-charcoal mt-2">Evidence Map</h1>
        <p className="text-charcoal-light mt-3 leading-relaxed max-w-2xl">
          A condition-by-condition overview of where acupuncture research stands. Evidence quality is not uniform —
          some pain-related conditions have better support than others. This map reflects approximate research status
          as of current data and is labeled as educational sample data.
        </p>
      </div>

      <DisclaimerBanner />

      <div className="bg-parchment-dark border border-border rounded-xl p-5">
        <p className="text-sm text-charcoal-light leading-relaxed">
          <strong className="text-charcoal">Important note on interpretation:</strong>{' '}
          Evidence levels here reflect approximate overall research quality, not the absolute efficacy of acupuncture
          for each condition. A "B" rating means moderate evidence exists — not that the treatment is definitively
          effective or ineffective. Many trials compare acupuncture to no treatment rather than to active controls,
          which makes effect sizes appear larger than they may be when sham controls are used.
        </p>
      </div>

      {/* Legend */}
      <div className="flex gap-6 flex-wrap">
        <EvidenceLegend />
      </div>

      {/* Table - desktop */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b-2 border-border-dark">
              <th className="text-left text-xs font-semibold text-muted uppercase tracking-widest pb-3 pr-4">Condition</th>
              <th className="text-left text-xs font-semibold text-muted uppercase tracking-widest pb-3 px-4">Common Points</th>
              <th className="text-left text-xs font-semibold text-muted uppercase tracking-widest pb-3 px-4">Evidence</th>
              <th className="text-left text-xs font-semibold text-muted uppercase tracking-widest pb-3 px-4">Study Types</th>
              <th className="text-left text-xs font-semibold text-muted uppercase tracking-widest pb-3 pl-4">Limitations</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {EVIDENCE_MAP.map((entry) => (
              <tr key={entry.condition} className="group hover:bg-parchment-dark transition-colors">
                <td className="py-4 pr-4 align-top">
                  <p className="font-medium text-charcoal">{entry.condition}</p>
                </td>
                <td className="py-4 px-4 align-top">
                  <div className="flex flex-wrap gap-1">
                    {entry.commonPoints.map((pt) => (
                      <span key={pt} className="font-mono text-xs bg-white border border-border rounded px-1.5 py-0.5 text-ink-red">
                        {pt}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="py-4 px-4 align-top">
                  <EvidenceBadge level={entry.evidenceLevel} showLabel size="sm" />
                </td>
                <td className="py-4 px-4 align-top">
                  <ul className="text-xs text-charcoal-light space-y-0.5">
                    {entry.studyTypes.map((s) => (
                      <li key={s} className="flex gap-1">
                        <span className="text-muted">—</span>
                        {s}
                      </li>
                    ))}
                  </ul>
                </td>
                <td className="py-4 pl-4 align-top text-xs text-charcoal-light leading-relaxed">
                  {entry.mainLimitations}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Cards - mobile */}
      <div className="md:hidden space-y-4">
        {EVIDENCE_MAP.map((entry) => (
          <div key={entry.condition} className="border border-border rounded-xl bg-white p-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-serif text-lg text-charcoal">{entry.condition}</h3>
              <EvidenceBadge level={entry.evidenceLevel} showLabel />
            </div>
            <div>
              <p className="text-xs font-medium text-muted mb-1.5">Common Points</p>
              <div className="flex flex-wrap gap-1">
                {entry.commonPoints.map((pt) => (
                  <span key={pt} className="font-mono text-xs text-ink-red bg-white border border-border rounded px-2 py-0.5">
                    {pt}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-medium text-muted mb-1">Limitations</p>
              <p className="text-sm text-charcoal-light leading-relaxed">{entry.mainLimitations}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-muted mb-1">Mechanism Notes</p>
              <p className="text-sm text-charcoal-light leading-relaxed">{entry.mechanismNotes}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-border pt-4 text-xs text-muted">
        <p>
          Sample educational data. Ratings are approximate and for educational discussion only. This is not a clinical
          recommendation tool. Systematic reviews and Cochrane analyses should be consulted for current clinical guidance.
        </p>
      </div>
    </div>
  );
}
