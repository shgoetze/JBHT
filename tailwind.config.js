/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        canvas: '#F6F8FB',
        navy: {
          950: '#090F1D',
          900: '#0F172A',
          800: '#1E293B',
          700: '#334155',
        },
        jbht: {
          gold: '#D97706',
          goldHover: '#B45309',
          goldSoft: '#FEF3C7',
        },
      },
    },
  },
  plugins: [],
};
