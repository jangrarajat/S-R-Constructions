/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: '#171717',
        ink: '#101010',
        orange: '#F26A21',
        warmwhite: '#F3F0E9',
        concrete: '#A5A5A5',
      },
      fontFamily: {
        display: ['"Archivo"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      fontSize: {
        'mega': 'clamp(3rem, 9vw, 9rem)',
        'giant': 'clamp(2.5rem, 6vw, 6rem)',
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
    },
  },
  plugins: [],
}