# AcuAtlas

An educational research atlas mapping acupuncture points against modern anatomy, pain science, and clinical evidence.

> **Educational use only. Not medical advice. No needling instructions are provided.**

---

## What This Is

AcuAtlas is a student research project exploring acupuncture points through two lenses simultaneously: traditional Chinese medical theory and modern anatomical/evidence-based frameworks. It does not claim acupuncture is proven or unproven. It maps what is claimed, what has been studied, what is uncertain, and where older and newer vocabularies overlap or diverge.

---

## Stack

- **React 18** + **TypeScript**
- **Vite** (build tool)
- **Tailwind CSS v3** (styling)
- **React Router v6** (client-side routing)
- No backend. No database. No user data collected.

---

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — project overview and navigation |
| `/atlas` | Interactive point explorer with search, filters, and comparison |
| `/evidence-map` | Condition-by-condition evidence overview |
| `/anatomy-lens` | Browse by anatomical structure (nerves, muscles, pathways) |
| `/research-notes` | Expandable methodology and epistemology notes |
| `/methodology` | How points are categorized and evidence is rated |
| `/safety` | Explicit safety and scope boundaries |
| `/about` | Project background |

---

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm 9+

### Installation

```bash
git clone <repo-url>
cd acuatlas
npm install
```

### Development

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

### Production Build

```bash
npm run build
```

Output goes to `dist/`. Preview locally:

```bash
npm run preview
```

---

## Deployment

### Vercel

1. Push to GitHub
2. Import the repo in Vercel
3. Set framework to **Vite**
4. Deploy — no environment variables needed

### GitHub Pages

1. In `vite.config.ts`, set `base` to your repo name:
   ```ts
   base: '/acuatlas/',
   ```
2. Run `npm run build`
3. Deploy the `dist/` folder using `gh-pages`:
   ```bash
   npm install -D gh-pages
   npx gh-pages -d dist
   ```

---

## Adding More Points

All point data lives in `src/data/points.ts`. Each point follows this schema:

```ts
{
  id: "LI4",                          // Standard alphanumeric code
  pinyin: "Hegu",                     // Romanized name
  chinese: "合谷",                    // Chinese characters
  meridian: "Large Intestine",        // Meridian name
  bodyRegion: "Hand",                 // General body region
  generalLocation: "...",             // Educational description, NOT needling guidance
  traditionalAssociations: [],        // Array of strings
  anatomy: {
    nearbyMuscles: [],
    nearbyNerves: [],
    nearbyVessels: [],
    dermatomes: [],
    cautionNotes: [],                 // Safety notes
  },
  evidence: [
    {
      condition: "...",
      level: "A" | "B" | "C" | "D" | "X",
      summary: "...",
      limitations: "...",
    }
  ],
  mechanisms: [],                     // Proposed biological mechanisms
  interpretationNote: "...",          // Traditional vs. anatomical reflection
  safetyLevel: "Standard" | "Caution" | "High Caution",
  tags: [],
}
```

**Safety rule**: Never include needling depth, angle, or insertion technique in any field.

---

## Evidence Level System

| Level | Meaning |
|-------|---------|
| A | Strong clinical evidence — multiple systematic reviews or large trials |
| B | Moderate evidence — promising but condition-specific |
| C | Mixed or limited evidence |
| D | Mostly traditional use or weak evidence |
| X | Safety concern or not recommended for self-use |

All current evidence data is labeled as **sample educational data**. Real clinical decisions should reference primary literature (Cochrane Reviews, AHRQ reports, peer-reviewed journals).

---

## Research Integrity

> *"Tradition is not treated as proof. Uncertainty is not treated as dismissal."*

---

## License

Educational use. Not for clinical application.
