export function SafetyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div>
        <p className="text-xs font-semibold text-muted uppercase tracking-widest">AcuAtlas</p>
        <h1 className="font-serif text-4xl text-charcoal mt-2">Safety &amp; Scope</h1>
        <p className="text-charcoal-light mt-3 leading-relaxed">
          The following statements define what this site is, what it is not, and who should
          be consulted for actual clinical care.
        </p>
      </div>

      {/* Major disclaimer box */}
      <div className="border-2 border-ink-red/30 rounded-xl bg-red-50 p-6 space-y-3">
        <h2 className="font-serif text-xl text-charcoal">Scope Statement</h2>
        <ul className="space-y-2">
          {[
            'This site is educational only. It is a student research project, not a clinical tool.',
            'It does not teach acupuncture technique, needling depth, angle, or insertion method.',
            'It does not provide treatment recommendations for any condition.',
            'It must not be used for self-diagnosis or to guide any medical decision.',
            'Do not needle yourself or other people. This is unsafe and potentially illegal without licensure.',
            'Acupuncture must only be performed by licensed, trained acupuncturists or medical professionals with acupuncture training, using sterile single-use needles.',
            'Sterile technique is non-negotiable. Infection, injury, and serious adverse events have been documented in settings where proper technique is not followed.',
          ].map((statement, i) => (
            <li key={i} className="flex gap-3 text-sm text-charcoal leading-relaxed">
              <span className="shrink-0 text-ink-red font-semibold mt-0.5" aria-hidden="true">—</span>
              {statement}
            </li>
          ))}
        </ul>
      </div>

      {/* Who should consult professionals */}
      <section aria-labelledby="special-populations">
        <h2 id="special-populations" className="font-serif text-2xl text-charcoal mb-4">Special Populations</h2>
        <p className="text-sm text-charcoal-light leading-relaxed mb-4">
          The following populations should consult qualified medical clinicians before considering acupuncture,
          and should not base any decisions on information found on this site:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            ['Pregnant individuals', 'Several points have traditional and evidence-based cautions during pregnancy. Classical sources note specific points as contraindicated during pregnancy.'],
            ['Immunocompromised individuals', 'Skin penetration carries infection risk that is elevated in immunocompromised patients.'],
            ['Individuals on anticoagulants or blood thinners', 'Bleeding risk at needle sites may be elevated.'],
            ['Individuals with pacemakers or implanted devices', 'Electroacupuncture specifically may interact with electrical implants.'],
            ['Individuals with active skin infections or open wounds', 'Needling through or near infected or wounded tissue is contraindicated.'],
            ['Individuals with clotting disorders', 'Bleeding complications, though rare with acupuncture, are more significant in this population.'],
            ['Individuals with serious medical conditions', 'Acupuncture should complement, not replace, evidence-based medical care for serious conditions.'],
          ].map(([group, note]) => (
            <div key={group} className="border border-border rounded-lg p-4 bg-white">
              <h3 className="text-sm font-semibold text-charcoal mb-1">{group}</h3>
              <p className="text-xs text-charcoal-light leading-relaxed">{note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Adverse events */}
      <section aria-labelledby="adverse-events">
        <h2 id="adverse-events" className="font-serif text-2xl text-charcoal mb-4">Known Adverse Events</h2>
        <p className="text-sm text-charcoal-light leading-relaxed mb-3">
          When performed by trained professionals with sterile technique, serious adverse events from acupuncture
          are rare but documented in the literature. Known risks include:
        </p>
        <ul className="space-y-2 text-sm text-charcoal-light">
          {[
            'Bruising, soreness, or minor bleeding at needle sites — common and usually self-limiting',
            'Infection — rare with sterile technique; documented with improper technique or reuse of needles',
            'Pneumothorax — a rare but serious complication of needling in the chest or upper back region',
            'Nerve injury — documented in rare cases with improper needling near major nerves',
            'Vascular injury — rare; documented near the popliteal fossa and vertebral artery regions',
            'Broken or retained needles — very rare with high-quality single-use needles',
            'Fainting or vasovagal response — not uncommon, particularly in first-time patients',
          ].map((event, i) => (
            <li key={i} className="flex gap-2">
              <span className="text-muted shrink-0">—</span>
              {event}
            </li>
          ))}
        </ul>
        <p className="text-xs text-muted mt-4 italic">
          This list is educational and not exhaustive. Consult professional acupuncture safety literature for
          comprehensive adverse event data.
        </p>
      </section>

      {/* Finding a professional */}
      <section aria-labelledby="finding-professionals">
        <h2 id="finding-professionals" className="font-serif text-2xl text-charcoal mb-4">Finding Qualified Professionals</h2>
        <p className="text-sm text-charcoal-light leading-relaxed">
          In the United States, acupuncturists are licensed at the state level. The typical credential is L.Ac.
          (Licensed Acupuncturist). The National Certification Commission for Acupuncture and Oriental Medicine
          (NCCAOM) provides a national board examination. Medical doctors (M.D.) and osteopaths (D.O.) may also
          practice medical acupuncture with appropriate training. When seeking care, verify licensure status with
          your state's licensing board.
        </p>
        <p className="text-sm text-charcoal-light leading-relaxed mt-3">
          This site does not recommend specific practitioners, clinics, or organizations.
        </p>
      </section>
    </div>
  );
}
