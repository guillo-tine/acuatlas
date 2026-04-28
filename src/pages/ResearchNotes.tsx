import { useState } from 'react';
import { RESEARCH_NOTES } from '../data/researchNotes';
import { ResearchNoteCard } from '../components/ResearchNoteCard';

export function ResearchNotesPage() {
  const [activeTag, setActiveTag] = useState<string>('');
  const allTags = [...new Set(RESEARCH_NOTES.flatMap((n) => n.tags))].sort();

  const filtered = activeTag
    ? RESEARCH_NOTES.filter((n) => n.tags.includes(activeTag))
    : RESEARCH_NOTES;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div>
        <p className="text-xs font-semibold text-muted uppercase tracking-widest">AcuAtlas</p>
        <h1 className="font-serif text-4xl text-charcoal mt-2">Research Notes</h1>
        <p className="text-charcoal-light mt-3 leading-relaxed">
          A notebook of methodological observations, conceptual distinctions, and reflections on studying
          acupuncture from an evidence-based perspective. These notes are not clinical guidance — they are
          thinking-out-loud about epistemology, measurement, and translation between frameworks.
        </p>
      </div>

      {/* Tag filter */}
      <div>
        <p className="text-xs font-semibold text-muted uppercase tracking-widest mb-3">Filter by Topic</p>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveTag('')}
            className={`text-xs px-3 py-1.5 rounded border transition-colors focus:outline-none focus:ring-2 focus:ring-ink-blue/30 ${
              !activeTag
                ? 'bg-charcoal text-white border-charcoal'
                : 'bg-white text-charcoal-light border-border hover:border-border-dark'
            }`}
          >
            All
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag === activeTag ? '' : tag)}
              className={`text-xs px-3 py-1.5 rounded border transition-colors focus:outline-none focus:ring-2 focus:ring-ink-blue/30 ${
                activeTag === tag
                  ? 'bg-charcoal text-white border-charcoal'
                  : 'bg-white text-charcoal-light border-border hover:border-border-dark'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Notes */}
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <p className="text-muted text-sm">No notes match this filter.</p>
        ) : (
          filtered.map((note) => <ResearchNoteCard key={note.id} note={note} />)
        )}
      </div>

      <div className="border-t border-border pt-4 text-xs text-muted">
        <p>
          These notes represent student research observations. They are not peer-reviewed and should be
          treated as exploratory rather than authoritative. Dates reflect when notes were drafted.
        </p>
      </div>
    </div>
  );
}
