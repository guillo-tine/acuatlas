import { NavLink } from 'react-router-dom';
import { useState } from 'react';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/atlas', label: 'Atlas' },
  { to: '/evidence-map', label: 'Evidence Map' },
  { to: '/anatomy-lens', label: 'Anatomy Lens' },
  { to: '/research-notes', label: 'Research Notes' },
  { to: '/methodology', label: 'Methodology' },
  { to: '/safety', label: 'Safety & Scope' },
  { to: '/about', label: 'About' },
];

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-parchment border-b border-border">
      <nav aria-label="Main navigation" className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <NavLink
            to="/"
            className="flex items-baseline gap-2 focus:outline-none focus:ring-2 focus:ring-ink-blue/30 rounded"
            aria-label="AcuAtlas home"
          >
            <span className="font-serif text-xl font-bold text-charcoal tracking-tight">AcuAtlas</span>
            <span className="text-xs text-muted hidden sm:inline">research atlas</span>
          </NavLink>

          {/* Desktop nav */}
          <ul className="hidden lg:flex items-center gap-0.5" role="list">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `px-3 py-1.5 text-xs font-medium rounded transition-colors focus:outline-none focus:ring-2 focus:ring-ink-blue/30 ${
                      isActive
                        ? 'text-ink-red bg-ink-red/5'
                        : 'text-charcoal-light hover:text-charcoal hover:bg-parchment-dark'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 rounded text-charcoal-light hover:text-charcoal focus:outline-none focus:ring-2 focus:ring-ink-blue/30"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle navigation menu"
          >
            <span className="text-lg" aria-hidden="true">{menuOpen ? '×' : '≡'}</span>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div id="mobile-menu" className="lg:hidden border-t border-border py-2 pb-3">
            <ul role="list" className="space-y-0.5">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `block px-3 py-2 text-sm rounded transition-colors ${
                        isActive ? 'text-ink-red bg-ink-red/5' : 'text-charcoal-light hover:text-charcoal hover:bg-parchment-dark'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
