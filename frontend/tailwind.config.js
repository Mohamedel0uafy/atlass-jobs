/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: '#0D2B55',
        'blue-primary': '#1565C0',
        'blue-mid': '#1976D2',
        teal: '#26A69A',
        'teal-light': '#00ACC1',
        'bg': '#EDF2F7',
        'bg-hero': '#E8EEF5',
        'text': '#1A2744',
        'text-muted': '#6B7A99',
        'border': '#D1DCF0',
        'error': '#C62828',
        'success': '#2E7D32',
        'warning': '#E65100',
        'interview': '#6A1B9A',
      },
      fontFamily: {
        display: ['Montserrat', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontWeight: {
        'extrabold': '800',
      },
      boxShadow: {
        'card': '0 2px 8px rgba(13, 43, 85, 0.08)',
        'card-hover': '0 4px 16px rgba(13, 43, 85, 0.12)',
      },
      borderRadius: {
        'card': '10px',
      },
      transitionDuration: {
        '200': '200ms',
      },
    },
  },
  plugins: [],
}
