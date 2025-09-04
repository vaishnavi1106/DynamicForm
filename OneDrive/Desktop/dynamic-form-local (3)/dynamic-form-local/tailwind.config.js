/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#6E56CF',
          50: '#F3F0FF',
          100: '#E7E2FF',
          200: '#CFC6FF',
          300: '#B7A9FF',
          400: '#9F8DFF',
          500: '#8771FF',
          600: '#6E56CF',
          700: '#5946A7',
          800: '#46387F',
          900: '#342A58',
        },
        'gray-850': '#1f2937',
      },
      boxShadow: {
        soft: '0 8px 24px rgba(0,0,0,0.08)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      fontFamily: {
        poppins: ['Poppins'],
      },
    },
  },
  plugins: [],
}