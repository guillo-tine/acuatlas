import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="border-t border-border bg-parchment-dark mt-16" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div>
            <p className="font-serif font-bold text-charcoal">AcuAtlas</p>
            <p className="text-xs text-muted mt-1 leading-relaxed">
              An educational research atlas mapping acupuncture points against modern anatomy and clinical evidence.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-muted uppercase tracking-widest mb-2">Pages</p>
            <ul className="space-y-1">
              {[
                ['/', 'Home'],
                ['/atlas', 'Atlas'],
                ['/evidence-map', 'Evidence Map'],
                ['/safety', 'Safety & Scope'],
                ['/about', 'About'],
              ].map(([to, label]) => (
                <li key={to}>
                  <Link to={to} className="text-xs text-charcoal-light hover:text-charcoal transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold text-muted uppercase tracking-widest mb-2">Research Integrity</p>
            <blockquote className="border-l-2 border-ink-red/30 pl-3">
              <p className="text-xs text-charcoal-light italic leading-relaxed">
                "Tradition is not treated as proof.<br />
                Uncertainty is not treated as dismissal."
              </p>
            </blockquote>
          </div>
        </div>
        <div className="border-t border-border mt-6 pt-4 text-xs text-muted">
          <p>Educational use only. Not medical advice. No diagnosis, treatment, or needling instructions. Consult licensed professionals for all clinical decisions.</p>
        </div>
      </div>
    </footer>
  );
}
