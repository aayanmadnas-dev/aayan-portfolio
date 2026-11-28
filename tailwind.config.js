/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // ── Design Tokens ──────────────────────────────────
        canvas:    '#FAFAF8',   // off-white page background
        surface:   '#F4F4F1',   // card / section backgrounds
        border:    '#E5E5E0',   // subtle borders
        ink: {
          900: '#1A1A1A',       // primary headings
          700: '#3D3D3D',       // body text
          500: '#6B6B6B',       // secondary / muted text
          300: '#A8A8A0',       // placeholder / disabled
        },
        accent: {
          DEFAULT: '#2563EB',   // professional blue
          hover:   '#1D4ED8',
          light:   '#EFF6FF',   // very light blue tint
          border:  '#BFDBFE',
        },
      },
      fontFamily: {
        sans:    ['Inter', 'system-ui', 'sans-serif'],
        display: ['Inter', 'system-ui', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        '2xs': ['0.625rem', { lineHeight: '1rem' }],
      },
      boxShadow: {
        'card':    '0 1px 3px 0 rgb(0 0 0 / 0.06), 0 1px 2px -1px rgb(0 0 0 / 0.04)',
        'card-md': '0 4px 12px -2px rgb(0 0 0 / 0.08), 0 2px 4px -2px rgb(0 0 0 / 0.04)',
        'card-lg': '0 8px 24px -4px rgb(0 0 0 / 0.10), 0 4px 8px -4px rgb(0 0 0 / 0.04)',
        'nav':     '0 1px 0 0 #E5E5E0',
      },
      borderRadius: {
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
      },
      maxWidth: {
        'content': '1120px',
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
};

