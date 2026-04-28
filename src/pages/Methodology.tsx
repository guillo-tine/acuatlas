export function MethodologyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      <div>
        <p className="text-xs font-semibold text-muted uppercase tracking-widest">AcuAtlas</p>
        <h1 className="font-serif text-4xl text-charcoal mt-2">Methodology</h1>
        <p className="text-charcoal-light mt-3 leading-relaxed">
          How points are categorized, how evidence is rated, and the interpretive principles that govern this atlas.
          Transparency about method is a condition of intellectual honesty.
        </p>
      </div>

      {/* Data categories */}
      <div className="space-y-8">
        {[
          {
            number: '01',
            title: 'Traditional Data',
            content: `Each point is documented with its classical identifiers: standard alphanumeric code (e.g., LI4), Pinyin romanization, Chinese characters, and meridian affiliation. Traditional associations are drawn from major classical Chinese medical texts and modern TCM reference literature.

Traditional associations are listed as "traditionally associated with" — not as clinical recommendations. They represent what classical literature claims about each point, not what controlled trials have demonstrated.`,
          },
          {
            number: '02',
            title: 'Anatomical Data',
            content: `Anatomical data is provided as general educational context, not clinical guidance. This includes:

— Broad body region (hand, forearm, lower leg, etc.)
— Nearby muscles identified by anatomical name
— Nearby peripheral nerves and their branches
— Relevant vessels where proximity has safety implications
— Dermatome or sensory region, where applicable

No needling depth, angle, or insertion technique is included anywhere in this atlas. This is a categorical boundary, not an oversight.`,
          },
          {
            number: '03',
            title: 'Evidence Data',
            content: `Evidence ratings are assigned per condition studied in relation to each point. The rating system used is:

A — Strong clinical evidence from multiple systematic reviews or large trials
B — Moderate evidence; promising but condition-specific, with limitations
C — Mixed or limited evidence; results inconsistent across trials
D — Mostly traditional use; weak or absent controlled clinical evidence
X — Safety concern or not recommended for self-use

Ratings are approximate and for educational discussion only. They are not clinical recommendations and have not been peer-reviewed. The evidence landscape for acupuncture changes as new trials are published; this atlas reflects data available at time of compilation and should be treated as a starting point, not a final word.

Important: All data on this site is labeled as "sample educational data." Real citations should be drawn from primary literature (e.g., Cochrane Reviews, AHRQ systematic reviews, peer-reviewed journals).`,
          },
          {
            number: '04',
            title: 'Safety Data',
            content: `Safety notes are included for all points. They address:

— Vascular proximity (arteries or veins near the point location)
— Neural proximity (nerves that could be at risk with improper technique)
— Pregnancy cautions (traditional and modern)
— Infection risk (universal with any skin-penetrating procedure)
— Professional-only boundaries (all acupuncture)

Safety levels are coded as Standard, Caution, or High Caution. High Caution indicates points near major neurovascular structures or with well-documented adverse event reports in the literature. These ratings do not imply that a point is dangerous when performed by trained professionals — only that the region requires particular expertise.`,
          },
          {
            number: '05',
            title: 'Interpretation Rules',
            content: `The following principles govern how data is presented and interpreted throughout this atlas:

1. Tradition is not treated as proof. A point's presence in classical literature for centuries does not constitute clinical evidence. It constitutes cultural and historical significance, which is separately valuable.

2. Lack of mechanism is not treated as falsehood. The absence of a confirmed biological mechanism does not mean a treatment has no effect. It means the mechanism is not yet understood or may involve pathways not yet studied.

3. Traditional language and anatomical language are kept distinct. Classical terms like "Qi stagnation" or "meridian" are not translated into anatomical equivalents. Comparisons note where overlap exists and where translation fails.

4. Causation is not inferred from association. If a point is near a nerve and studied for pain relief, this does not prove that nerve stimulation is the mechanism. It is a hypothesis worth noting.

5. Treatment instructions are categorically excluded. This atlas does not teach acupuncture. It studies acupuncture from the outside.`,
          },
        ].map((section) => (
          <section key={section.number} aria-labelledby={`method-${section.number}`}>
            <div className="flex gap-4 items-baseline mb-3">
              <span className="font-mono text-2xl font-light text-muted">{section.number}</span>
              <h2 id={`method-${section.number}`} className="font-serif text-xl text-charcoal">{section.title}</h2>
            </div>
            <div className="border-l-2 border-border pl-6 space-y-3">
              {section.content.split('\n\n').map((para, i) => {
                if (para.startsWith('A —') || para.startsWith('—')) {
                  return (
                    <div key={i} className="space-y-1">
                      {para.split('\n').map((line, j) => (
                        <p key={j} className="text-sm text-charcoal-light leading-relaxed flex gap-2">
                          {line}
                        </p>
                      ))}
                    </div>
                  );
                }
                return (
                  <p key={i} className="text-sm text-charcoal-light leading-relaxed whitespace-pre-line">
                    {para}
                  </p>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      <div className="border border-border rounded-xl bg-parchment-dark p-5">
        <blockquote className="border-l-2 border-ink-red/30 pl-4">
          <p className="text-sm text-charcoal italic leading-relaxed">
            "Tradition is not treated as proof. Uncertainty is not treated as dismissal."
          </p>
          <footer className="text-xs text-muted mt-2">— AcuAtlas Research Integrity Principle</footer>
        </blockquote>
      </div>
    </div>
  );
}
