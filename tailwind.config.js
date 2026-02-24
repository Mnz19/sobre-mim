/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Preset D — Clínica Vapor
        primary:   '#0A0A14',
        accent:    '#7B61FF',
        ghost:     '#F0EFF4',
        graphite:  '#18181B',
        'accent-dim': '#5B41DF',
        'accent-glow': 'rgba(123,97,255,0.3)',
      },
      fontFamily: {
        sans:   ['Sora', 'sans-serif'],
        drama:  ['"Instrument Serif"', 'serif'],
        mono:   ['"Fira Code"', 'monospace'],
      },
      borderRadius: {
        '2rem': '2rem',
        '3rem': '3rem',
        '4rem': '4rem',
      },
    },
  },
  plugins: [],
}
