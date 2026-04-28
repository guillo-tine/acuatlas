export function AboutPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div>
        <p className="text-xs font-semibold text-muted uppercase tracking-widest">AcuAtlas</p>
        <h1 className="font-serif text-4xl text-charcoal mt-2">About</h1>
      </div>

      <div className="space-y-6 text-charcoal leading-relaxed">
        <p>
          AcuAtlas began as a personal attempt to understand something I grew up around. In my family,
          acupuncture was not exotic. It was part of ordinary conversation, especially when my mother, a nurse,
          dealt with shoulder and back pain after long shifts. At school, however, I was trained to ask for
          mechanisms, controls, and evidence.
        </p>
        <p>
          This project lives in that tension. It does not try to prove acupuncture right or wrong. It tries
          to map what is claimed, what is known, what is uncertain, and what older medical language may or
          may not translate into modern anatomy.
        </p>
        <p>
          I was interested in Chinese medicine not as a believer and not as a skeptic, but as someone who
          noticed that the question deserved more careful attention than either dismissal or uncritical
          acceptance usually gave it. There is a serious literature here — in clinical trial design,
          in neuroscience, in the history and philosophy of medicine. I wanted to learn to read it.
        </p>
        <p>
          The result is a research atlas, not a treatment guide. Every point profile is annotated with
          the caution that it is educational. No needling instructions are given. No diagnoses are suggested.
          The goal is to put traditional and modern frameworks side by side and see what each illuminates
          and what each obscures.
        </p>
      </div>

      <div className="border-l-2 border-ink-red/30 pl-5 py-1">
        <p className="text-charcoal italic leading-relaxed">
          "The most honest thing I can say about acupuncture is that the evidence is mixed, the mechanisms
          are partly understood, the cultural history is long, and dismissing any of these without looking
          carefully is a mistake in both directions."
        </p>
      </div>

      <div className="space-y-5">
        <h2 className="font-serif text-2xl text-charcoal">Technical Notes</h2>
        <p className="text-sm text-charcoal-light leading-relaxed">
          AcuAtlas is built with React, TypeScript, Vite, and Tailwind CSS. All point data is stored in
          local TypeScript files — no backend, no database, no user data collection of any kind. The site
          is deployable as a static site on GitHub Pages or Vercel.
        </p>
        <p className="text-sm text-charcoal-light leading-relaxed">
          All evidence ratings are labeled as sample educational data. They are approximations intended
          to illustrate the evidence-rating system, not authoritative clinical assessments. Real citations
          and peer-reviewed sources should be consulted for any clinical or academic purpose.
        </p>
        <p className="text-sm text-charcoal-light leading-relaxed">
          The point database currently includes twelve seed points. Additional points can be added by
          extending the <code className="font-mono text-xs bg-parchment-dark border border-border rounded px-1.5 py-0.5">points.ts</code> data
          file following the documented schema.
        </p>
      </div>

      <div className="space-y-4">
        <h2 className="font-serif text-2xl text-charcoal">Data Sources and Influences</h2>
        <ul className="space-y-2 text-sm text-charcoal-light">
          {[
            'Classical Chinese medical texts and modern TCM reference literature for traditional associations',
            'Gray\'s Anatomy and standard anatomical references for nearby structures',
            'Cochrane systematic reviews for evidence-level orientations',
            'AHRQ evidence reports on acupuncture for specific conditions',
            'Academic literature on placebo biology, pain science, and contextual healing',
            'The work of researchers in integrative medicine who have argued for careful, neither credulous nor dismissive, engagement with traditional medical systems',
          ].map((source, i) => (
            <li key={i} className="flex gap-2">
              <span className="text-muted shrink-0">—</span>
              {source}
            </li>
          ))}
        </ul>
        <p className="text-xs text-muted italic mt-2">
          Specific citations will be added as the project matures. Current data should be treated as
          educational scaffolding, not referenced literature.
        </p>
      </div>

      <div className="border border-border rounded-xl bg-parchment-dark p-5">
        <h3 className="font-serif text-lg text-charcoal mb-3">Research Integrity</h3>
        <blockquote className="border-l-2 border-ink-red/30 pl-4">
          <p className="text-sm text-charcoal italic leading-relaxed">
            "Tradition is not treated as proof.<br />
            Uncertainty is not treated as dismissal."
          </p>
        </blockquote>
      </div>
    </div>
  );
}
