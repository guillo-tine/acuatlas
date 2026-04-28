/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        parchment: '#f5f2eb',
        'parchment-dark': '#ede9e0',
        charcoal: '#1c1c1c',
        'charcoal-mid': '#2e2e2e',
        'charcoal-light': '#4a4a4a',
        ink: '#3d3028',
        'ink-red': '#8b2e2e',
        'ink-red-light': '#a63a3a',
        'ink-blue': '#1e3a5f',
        'ink-blue-light': '#2a4f7c',
        muted: '#7a7068',
        border: '#d4cfc6',
        'border-dark': '#b8b0a4',
        'evidence-a': '#2d6a4f',
        'evidence-b': '#386fa4',
        'evidence-c': '#8b6914',
        'evidence-d': '#6b3a2a',
        'evidence-x': '#8b0000',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Source Sans 3"', 'system-ui', 'sans-serif'],
        mono: ['"Source Code Pro"', 'monospace'],
      },
    },
  },
  plugins: [],
}
