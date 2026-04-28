import { Link } from 'react-router-dom';
import { DisclaimerBanner } from '../components/DisclaimerBanner';

export function HomePage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-16">
      {/* Hero */}
      <section className="space-y-6" aria-labelledby="hero-title">
        <div className="space-y-3">
          <p className="text-xs font-semibold text-muted uppercase tracking-widest">Student Research Project</p>
          <h1 id="hero-title" className="font-serif text-5xl sm:text-6xl font-bold text-charcoal tracking-tight leading-none">
            AcuAtlas
          </h1>
          <p className="text-lg text-charcoal-light leading-relaxed max-w-2xl">
            An educational map of acupuncture points, anatomy, pain mechanisms, and clinical evidence.
          </p>
        </div>

        <div className="max-w-2xl space-y-4 text-charcoal-light leading-relaxed">
          <p>
            This project began from a personal question: how can an old Chinese medical system be studied without either
            romanticizing it or dismissing it?
          </p>
          <p>
            AcuAtlas does not argue that acupuncture is proven or unproven. It maps what is claimed, what has been
            studied, what is anatomically adjacent, and where traditional and modern explanations overlap or diverge.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            to="/atlas"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-ink-red text-white text-sm font-medium rounded-lg hover:bg-ink-red-light transition-colors focus:outline-none focus:ring-2 focus:ring-ink-red/40"
          >
            Open Atlas →
          </Link>
          <Link
            to="/evidence-map"
            className="inline-flex items-center gap-2 px-5 py-2.5 border border-border text-charcoal text-sm font-medium rounded-lg hover:bg-parchment-dark transition-colors focus:outline-none focus:ring-2 focus:ring-ink-blue/30"
          >
            View Evidence Map
          </Link>
        </div>
      </section>

      {/* Disclaimer */}
      <DisclaimerBanner />

      {/* Feature Cards */}
      <section aria-labelledby="features-title">
        <h2 id="features-title" className="sr-only">Key features of AcuAtlas</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            {
              number: '01',
              title: 'Traditional Point Knowledge',
              description:
                'Each point includes its classical name, meridian affiliation, traditional associations, and historical significance within Chinese medical theory.',
              link: '/atlas',
            },
            {
              number: '02',
              title: 'Modern Anatomical Context',
              description:
                'Nearby muscles, nerves, vessels, and dermatomes are documented alongside general body region descriptions. No needling depth or technique is included.',
              link: '/anatomy-lens',
            },
            {
              number: '03',
              title: 'Evidence and Mechanism Review',
              description:
                'Clinical evidence is rated and summarized for each studied condition. Proposed biological mechanisms are listed with appropriate epistemic caution.',
              link: '/evidence-map',
            },
          ].map((card) => (
            <Link
              key={card.number}
              to={card.link}
              className="group border border-border rounded-xl p-6 bg-white hover:border-ink-blue/30 hover:shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-ink-blue/30"
            >
              <p className="font-mono text-3xl font-light text-muted group-hover:text-ink-blue transition-colors">{card.number}</p>
              <h3 className="font-serif text-lg text-charcoal mt-3 mb-2">{card.title}</h3>
              <p className="text-sm text-charcoal-light leading-relaxed">{card.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Quick nav */}
      <section aria-labelledby="sections-title">
        <h2 id="sections-title" className="text-xs font-semibold text-muted uppercase tracking-widest mb-4">All Sections</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {[
            ['/atlas', 'Atlas'],
            ['/evidence-map', 'Evidence Map'],
            ['/anatomy-lens', 'Anatomy Lens'],
            ['/research-notes', 'Research Notes'],
            ['/methodology', 'Methodology'],
            ['/safety', 'Safety & Scope'],
            ['/about', 'About'],
          ].map(([to, label]) => (
            <Link
              key={to}
              to={to}
              className="text-sm text-charcoal-light border border-border rounded-lg px-3 py-2 hover:bg-parchment-dark hover:border-border-dark transition-colors text-center focus:outline-none focus:ring-2 focus:ring-ink-blue/30"
            >
              {label}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
