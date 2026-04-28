import { useState } from 'react';
import { POINTS } from '../data/points';
import { Link } from 'react-router-dom';

interface AnatomyStructure {
  name: string;
  type: 'nerve' | 'muscle' | 'fascia' | 'dermatome' | 'pathway';
  description: string;
  relatedPoints: string[];
}

const ANATOMY_STRUCTURES: AnatomyStructure[] = [
  {
    name: 'Radial Nerve',
    type: 'nerve',
    description:
      'The radial nerve and its superficial branches innervate the dorsal hand and lateral forearm. Several acupuncture points fall within this distribution.',
    relatedPoints: ['LI4', 'LU7'],
  },
  {
    name: 'Median Nerve',
    type: 'nerve',
    description:
      'The median nerve runs through the carpal tunnel and supplies the anterior forearm and palm. Its proximity to wrist and forearm points is anatomically significant.',
    relatedPoints: ['PC6'],
  },
  {
    name: 'Ulnar Nerve',
    type: 'nerve',
    description:
      'The ulnar nerve passes medially through the wrist and supplies the fourth and fifth fingers. The medial wrist region contains points near this structure.',
    relatedPoints: ['HT7'],
  },
  {
    name: 'Tibial Nerve',
    type: 'nerve',
    description:
      'The tibial nerve is a major branch of the sciatic nerve running through the posterior leg and medial ankle. Several lower limb points are near this nerve.',
    relatedPoints: ['SP6', 'BL40', 'KI3'],
  },
  {
    name: 'Deep Peroneal Nerve',
    type: 'nerve',
    description:
      'The deep peroneal (fibular) nerve supplies the anterior compartment of the leg and the dorsal foot between the first and second toes.',
    relatedPoints: ['ST36', 'LR3'],
  },
  {
    name: 'Occipital Nerves',
    type: 'nerve',
    description:
      'The greater and lesser occipital nerves emerge at the base of the skull and supply the posterior scalp. The occiput is a region dense with these branches.',
    relatedPoints: ['GB20', 'GV20'],
  },
  {
    name: 'Trapezius',
    type: 'muscle',
    description:
      'The trapezius is a large superficial muscle of the upper back and neck. It is commonly associated with myofascial pain and trigger points.',
    relatedPoints: ['GB20'],
  },
  {
    name: 'Erector Spinae / Multifidus',
    type: 'muscle',
    description:
      'The deep paraspinal muscles of the lumbar region are among the most clinically significant for lower back pain. Several bladder meridian back points are near these muscles.',
    relatedPoints: ['BL23'],
  },
  {
    name: 'First Dorsal Interosseous (Hand)',
    type: 'muscle',
    description:
      'This intrinsic hand muscle is prominent in the web space between the thumb and index finger, a region studied extensively in acupuncture research.',
    relatedPoints: ['LI4'],
  },
  {
    name: 'Soleus / Flexor Group (Medial Leg)',
    type: 'muscle',
    description:
      'The deep flexor muscles of the medial lower leg run adjacent to the posterior tibial neurovascular bundle. Several points are in this region.',
    relatedPoints: ['SP6', 'KI3'],
  },
  {
    name: 'Descending Pain Modulation',
    type: 'pathway',
    description:
      'A central nervous system pathway by which the brain can reduce pain signals from the spinal cord. Involves the periaqueductal gray, rostral ventromedial medulla, and dorsal horn. Many proposed acupuncture mechanisms invoke this pathway.',
    relatedPoints: ['LI4', 'ST36', 'BL23', 'BL40'],
  },
  {
    name: 'Cervical Dermatomes C6–C7',
    type: 'dermatome',
    description:
      'The C6 and C7 dermatomes supply sensation to the thumb, index finger, and middle finger. Points on the radial side of the hand fall within this sensory distribution.',
    relatedPoints: ['LI4', 'LU7'],
  },
  {
    name: 'Lumbar Dermatomes L4–L5',
    type: 'dermatome',
    description:
      'The L4 and L5 dermatomes supply the medial lower leg, dorsum of the foot, and big toe region. Several acupuncture points fall within this distribution.',
    relatedPoints: ['ST36', 'SP6', 'LR3'],
  },
  {
    name: 'Thoracolumbar Fascia',
    type: 'fascia',
    description:
      'A dense connective tissue structure of the lower back and lumbar region. Some researchers have proposed fascial mechanoreception as a possible mechanism for acupuncture effects in this region.',
    relatedPoints: ['BL23'],
  },
];

const TYPE_LABELS = {
  nerve: 'Nerve',
  muscle: 'Muscle',
  fascia: 'Fascia / Connective Tissue',
  dermatome: 'Dermatome',
  pathway: 'Pain Pathway',
};

const TYPE_COLORS: Record<string, string> = {
  nerve: 'bg-ink-blue/8 text-ink-blue border-ink-blue/20',
  muscle: 'bg-evidence-a/8 text-evidence-a border-evidence-a/20',
  fascia: 'bg-evidence-c/8 text-evidence-c border-evidence-c/20',
  dermatome: 'bg-evidence-d/8 text-evidence-d border-evidence-d/20',
  pathway: 'bg-ink-red/8 text-ink-red border-ink-red/20',
};

export function AnatomyLensPage() {
  const [activeType, setActiveType] = useState<string>('all');
  const [selectedStructure, setSelectedStructure] = useState<AnatomyStructure | null>(null);

  const filtered = activeType === 'all'
    ? ANATOMY_STRUCTURES
    : ANATOMY_STRUCTURES.filter((s) => s.type === activeType);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div>
        <p className="text-xs font-semibold text-muted uppercase tracking-widest">AcuAtlas</p>
        <h1 className="font-serif text-4xl text-charcoal mt-2">Anatomy Lens</h1>
        <p className="text-charcoal-light mt-3 leading-relaxed max-w-2xl">
          Explore acupuncture points by anatomical structure rather than by meridian. This view maps where
          traditional point locations and modern anatomy overlap or diverge.
        </p>
      </div>

      {/* Key note */}
      <div className="border border-ink-blue/20 rounded-xl bg-ink-blue/5 p-5">
        <p className="text-sm text-charcoal leading-relaxed">
          <strong>On the purpose of this comparison:</strong>{' '}
          "The purpose of this comparison is not to claim that meridians are secretly nerves. It is to study where
          older maps and modern maps overlap, diverge, or resist translation."
        </p>
      </div>

      {/* Type filters */}
      <div>
        <p className="text-xs font-semibold text-muted uppercase tracking-widest mb-3">Filter by Structure Type</p>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveType('all')}
            className={`text-xs px-3 py-1.5 rounded border transition-colors focus:outline-none focus:ring-2 focus:ring-ink-blue/30 ${
              activeType === 'all'
                ? 'bg-charcoal text-white border-charcoal'
                : 'bg-white text-charcoal-light border-border hover:border-border-dark'
            }`}
          >
            All
          </button>
          {Object.entries(TYPE_LABELS).map(([type, label]) => (
            <button
              key={type}
              onClick={() => setActiveType(type)}
              className={`text-xs px-3 py-1.5 rounded border transition-colors focus:outline-none focus:ring-2 focus:ring-ink-blue/30 ${
                activeType === type
                  ? 'bg-charcoal text-white border-charcoal'
                  : 'bg-white text-charcoal-light border-border hover:border-border-dark'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Structure grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((structure) => (
          <button
            key={structure.name}
            onClick={() => setSelectedStructure(selectedStructure?.name === structure.name ? null : structure)}
            className={`text-left border rounded-xl p-5 transition-all focus:outline-none focus:ring-2 focus:ring-ink-blue/30 ${
              selectedStructure?.name === structure.name
                ? 'border-ink-blue/40 bg-ink-blue/5'
                : 'border-border bg-white hover:border-border-dark hover:shadow-sm'
            }`}
            aria-expanded={selectedStructure?.name === structure.name}
            aria-label={`${structure.name} — ${TYPE_LABELS[structure.type]}`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className={`text-xs px-2 py-0.5 rounded border ${TYPE_COLORS[structure.type]} font-medium`}>
                  {TYPE_LABELS[structure.type]}
                </span>
                <h3 className="font-serif text-lg text-charcoal mt-2">{structure.name}</h3>
              </div>
              <span className="text-muted text-sm mt-1" aria-hidden="true">
                {selectedStructure?.name === structure.name ? '▲' : '▼'}
              </span>
            </div>

            {selectedStructure?.name === structure.name ? (
              <div className="mt-3 space-y-3 text-left">
                <p className="text-sm text-charcoal leading-relaxed">{structure.description}</p>
                <div>
                  <p className="text-xs font-medium text-muted mb-2">
                    Points anatomically near this structure (educational, not clinical guidance):
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {structure.relatedPoints.map((pid) => {
                      const point = POINTS.find((p) => p.id === pid);
                      return (
                        <Link
                          key={pid}
                          to={`/atlas`}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 text-xs bg-white border border-border rounded px-2 py-1 hover:border-ink-red/30 transition-colors group"
                          aria-label={`View ${pid} in atlas`}
                        >
                          <span className="font-mono text-ink-red font-semibold">{pid}</span>
                          {point && <span className="text-charcoal-light">{point.pinyin}</span>}
                        </Link>
                      );
                    })}
                  </div>
                </div>
                <p className="text-xs text-muted italic">
                  Proximity is anatomical and educational — it does not imply equivalence between the acupuncture
                  system and modern anatomy.
                </p>
              </div>
            ) : (
              <p className="text-sm text-charcoal-light mt-2 line-clamp-2">{structure.description}</p>
            )}
          </button>
        ))}
      </div>

      {/* Sections overview */}
      <div className="border-t border-border pt-8 space-y-6">
        <h2 className="font-serif text-2xl text-charcoal">Central Pain Modulation</h2>
        <p className="text-charcoal-light leading-relaxed max-w-2xl">
          Many proposed mechanisms for acupuncture involve not peripheral points but central nervous system pathways.
          The periaqueductal gray (PAG), rostral ventromedial medulla (RVM), and spinal dorsal horn are key nodes
          in descending pain inhibition. If acupuncture activates these pathways — through sensory input from
          peripheral needling — this could explain some analgesic effects independent of specific point location.
        </p>
        <p className="text-sm text-muted italic">
          This remains a hypothesis. The mechanisms of acupuncture analgesia are studied but not fully established.
        </p>
      </div>
    </div>
  );
}
