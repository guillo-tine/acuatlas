import { useState } from 'react';
import type { ResearchNote } from '../data/researchNotes';

interface ResearchNoteCardProps {
  note: ResearchNote;
}

export function ResearchNoteCard({ note }: ResearchNoteCardProps) {
  const [expanded, setExpanded] = useState(false);

  const formattedDate = new Date(note.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  // Simple markdown-ish rendering: bold **text** and line breaks
  function renderNote(text: string) {
    return text.split('\n').map((line, i) => {
      if (line.startsWith('**') && line.endsWith('**') && line.length > 4) {
        const content = line.slice(2, -2);
        return <p key={i} className="font-semibold text-charcoal mt-4 mb-1">{content}</p>;
      }
      const parts = line.split(/(\*\*[^*]+\*\*)/g).map((part, j) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={j}>{part.slice(2, -2)}</strong>;
        }
        return part;
      });
      if (line.trim() === '') return <br key={i} />;
      return <p key={i} className="text-sm text-charcoal leading-relaxed">{parts}</p>;
    });
  }

  return (
    <article
      className="border border-border rounded-lg bg-white overflow-hidden"
      aria-label={`Research note: ${note.title}`}
    >
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <h3 className="font-serif text-lg text-charcoal leading-snug">{note.title}</h3>
            <p className="text-xs text-muted mt-1">{formattedDate}</p>
          </div>
          <button
            onClick={() => setExpanded(!expanded)}
            className="shrink-0 text-xs px-3 py-1.5 border border-border rounded text-charcoal-light hover:border-ink-blue/30 hover:text-ink-blue transition-colors focus:outline-none focus:ring-2 focus:ring-ink-blue/30"
            aria-expanded={expanded}
            aria-controls={`note-${note.id}`}
          >
            {expanded ? 'Collapse' : 'Read'}
          </button>
        </div>
        <p className="text-sm text-charcoal-light leading-relaxed mt-3">{note.summary}</p>
        <div className="flex flex-wrap gap-1.5 mt-3">
          {note.tags.map((tag) => (
            <span key={tag} className="text-xs text-muted bg-parchment-dark border border-border rounded px-2 py-0.5">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {expanded && (
        <div
          id={`note-${note.id}`}
          className="border-t border-border bg-parchment-dark px-5 py-4 space-y-1"
        >
          {renderNote(note.fullNote)}
        </div>
      )}
    </article>
  );
}
