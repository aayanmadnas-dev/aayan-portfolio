// tailwind.config.cjs
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#0a0a0a',
        'bg-surface': '#161616',
        'bg-card': '#111111',
        charcoal: '#111111',
        'soft-gray': '#d1d5db',
        accent: '#ff6600', // electric orange
        'accent-hover': '#e65c00',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'accent-glow': '0 0 25px -5px rgba(255, 102, 0, 0.35)',
        'accent-glow-lg': '0 0 40px -5px rgba(255, 102, 0, 0.45)',
      },
    },
  },
  plugins: [],
};
