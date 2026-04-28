import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { HomePage } from './pages/Home';
import { AtlasPage } from './pages/Atlas';
import { EvidenceMapPage } from './pages/EvidenceMap';
import { AnatomyLensPage } from './pages/AnatomyLens';
import { ResearchNotesPage } from './pages/ResearchNotes';
import { MethodologyPage } from './pages/Methodology';
import { SafetyPage } from './pages/Safety';
import { AboutPage } from './pages/About';

function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center space-y-4">
      <p className="font-mono text-muted">404</p>
      <h1 className="font-serif text-3xl text-charcoal">Page not found</h1>
      <p className="text-charcoal-light">This page does not exist in the atlas.</p>
      <a href="/" className="inline-block text-sm text-ink-red hover:underline mt-4">
        Return to home →
      </a>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-parchment flex flex-col">
        <Navigation />
        <main className="flex-1" id="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/atlas" element={<AtlasPage />} />
            <Route path="/evidence-map" element={<EvidenceMapPage />} />
            <Route path="/anatomy-lens" element={<AnatomyLensPage />} />
            <Route path="/research-notes" element={<ResearchNotesPage />} />
            <Route path="/methodology" element={<MethodologyPage />} />
            <Route path="/safety" element={<SafetyPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
