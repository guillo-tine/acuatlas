import type { AcuPoint } from '../data/points';
import { EvidenceBadge } from './EvidenceBadge';
import { SafetyBadge } from './SafetyBadge';
import { MechanismTag } from './MechanismTag';
import { DisclaimerBanner } from './DisclaimerBanner';

interface PointDetailCardProps {
  point: AcuPoint;
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-xs font-semibold text-muted uppercase tracking-widest border-b border-border pb-2 mb-3">
      {children}
    </h3>
  );
}

export function PointDetailCard({ point }: PointDetailCardProps) {
  return (
    <article aria-label={`Point profile for ${point.id}`} className="space-y-6">
      {/* Header */}
      <div className="border-b border-border pb-5">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <div className="flex items-baseline gap-3 flex-wrap">
              <span className="font-mono text-2xl font-bold text-ink-red">{point.id}</span>
              <span className="font-serif text-2xl text-charcoal">{point.pinyin}</span>
              <span className="text-2xl text-muted">{point.chinese}</span>
            </div>
            <p className="text-sm text-charcoal-light mt-1">{point.meridian} Meridian · {point.bodyRegion}</p>
          </div>
          <SafetyBadge level={point.safetyLevel} />
        </div>
      </div>

      {/* Disclaimer */}
      <DisclaimerBanner compact />

      {/* General Location */}
      <section aria-labelledby={`${point.id}-location`}>
        <SectionTitle>General Location</SectionTitle>
        <p id={`${point.id}-location`} className="text-sm text-charcoal leading-relaxed bg-parchment-dark rounded p-3 border border-border">
          {point.generalLocation}
        </p>
      </section>

      {/* Traditional Associations */}
      <section aria-labelledby={`${point.id}-traditional`}>
        <SectionTitle>Traditional Associations</SectionTitle>
        <p className="text-xs text-muted mb-2 italic">
          Traditionally associated with — not treatment instructions
        </p>
        <div className="flex flex-wrap gap-2" id={`${point.id}-traditional`}>
          {point.traditionalAssociations.map((assoc) => (
            <span
              key={assoc}
              className="text-xs bg-white border border-border rounded px-2 py-1 text-charcoal"
            >
              {assoc}
            </span>
          ))}
        </div>
      </section>

      {/* Anatomy */}
      <section aria-labelledby={`${point.id}-anatomy`}>
        <SectionTitle>Anatomical Context</SectionTitle>
        <div id={`${point.id}-anatomy`} className="space-y-3">
          {point.anatomy.nearbyMuscles.length > 0 && (
            <div>
              <p className="text-xs font-medium text-charcoal-light mb-1.5">Nearby Muscles</p>
              <div className="flex flex-wrap gap-1.5">
                {point.anatomy.nearbyMuscles.map((m) => (
                  <span key={m} className="text-xs bg-white border border-border rounded px-2 py-0.5 text-charcoal">{m}</span>
                ))}
              </div>
            </div>
          )}
          {point.anatomy.nearbyNerves.length > 0 && (
            <div>
              <p className="text-xs font-medium text-charcoal-light mb-1.5">Nearby Nerves</p>
              <div className="flex flex-wrap gap-1.5">
                {point.anatomy.nearbyNerves.map((n) => (
                  <span key={n} className="text-xs bg-ink-blue/5 border border-ink-blue/15 rounded px-2 py-0.5 text-charcoal">{n}</span>
                ))}
              </div>
            </div>
          )}
          {point.anatomy.nearbyVessels.length > 0 && (
            <div>
              <p className="text-xs font-medium text-charcoal-light mb-1.5">Nearby Vessels</p>
              <div className="flex flex-wrap gap-1.5">
                {point.anatomy.nearbyVessels.map((v) => (
                  <span key={v} className="text-xs bg-ink-red/5 border border-ink-red/15 rounded px-2 py-0.5 text-charcoal">{v}</span>
                ))}
              </div>
            </div>
          )}
          {point.anatomy.dermatomes.length > 0 && (
            <div>
              <p className="text-xs font-medium text-charcoal-light mb-1.5">Dermatomes / Sensory Region</p>
              <div className="flex flex-wrap gap-1.5">
                {point.anatomy.dermatomes.map((d) => (
                  <span key={d} className="text-xs bg-white border border-border-dark rounded px-2 py-0.5 font-mono text-charcoal">{d}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Evidence */}
      <section aria-labelledby={`${point.id}-evidence`}>
        <SectionTitle>Clinical Evidence</SectionTitle>
        <p className="text-xs text-muted italic mb-3">
          Sample educational data. Citations to be added. Evidence ratings are approximate for educational purposes.
        </p>
        <div id={`${point.id}-evidence`} className="space-y-3">
          {point.evidence.map((ev, idx) => (
            <div key={idx} className="border border-border rounded-lg p-4 bg-white space-y-2">
              <div className="flex items-start justify-between gap-3 flex-wrap">
                <h4 className="text-sm font-medium text-charcoal">{ev.condition}</h4>
                <EvidenceBadge level={ev.level} showLabel size="sm" />
              </div>
              <p className="text-sm text-charcoal-light leading-relaxed">{ev.summary}</p>
              <div className="border-t border-border pt-2">
                <p className="text-xs text-muted">
                  <span className="font-medium">Limitations:</span> {ev.limitations}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Mechanisms */}
      <section aria-labelledby={`${point.id}-mechanisms`}>
        <SectionTitle>Mechanism Hypotheses</SectionTitle>
        <p className="text-xs text-muted italic mb-2">Proposed, not established — for educational context only.</p>
        <div id={`${point.id}-mechanisms`} className="flex flex-wrap gap-2">
          {point.mechanisms.map((m) => (
            <MechanismTag key={m} mechanism={m} />
          ))}
        </div>
      </section>

      {/* Interpretation Note */}
      <section aria-labelledby={`${point.id}-reflection`}>
        <SectionTitle>Reflection: Traditional vs. Anatomical Language</SectionTitle>
        <blockquote
          id={`${point.id}-reflection`}
          className="border-l-2 border-ink-red/30 pl-4 text-sm text-charcoal leading-relaxed italic bg-parchment-dark rounded-r p-3"
        >
          {point.interpretationNote}
        </blockquote>
      </section>

      {/* Safety */}
      <section aria-labelledby={`${point.id}-safety`}>
        <SectionTitle>Safety Notes</SectionTitle>
        <div
          id={`${point.id}-safety`}
          className={`rounded-lg p-4 border space-y-2 ${
            point.safetyLevel === 'High Caution'
              ? 'bg-red-50 border-red-200'
              : point.safetyLevel === 'Caution'
              ? 'bg-amber-50 border-amber-200'
              : 'bg-white border-border'
          }`}
        >
          {point.anatomy.cautionNotes.map((note, idx) => (
            <p key={idx} className="text-sm leading-relaxed text-charcoal flex gap-2">
              <span className="shrink-0 mt-0.5 text-muted" aria-hidden="true">—</span>
              {note}
            </p>
          ))}
        </div>
      </section>

      {/* Tags */}
      {point.tags.length > 0 && (
        <div className="pt-2 border-t border-border">
          <div className="flex flex-wrap gap-1.5">
            {point.tags.map((tag) => (
              <span key={tag} className="text-xs text-muted bg-parchment-dark border border-border rounded px-2 py-0.5">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
