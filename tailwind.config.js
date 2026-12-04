/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#0A1128',
        'navy-dark': '#050A1F',
        'navy-light': '#131E45',
        gold: '#D4AF37',
        'gold-light': '#F3E5AB',
        cream: '#F8F9FA',
        silver: '#8A99AD',
        
        // Purane colors ko naye colors se map kar diya
        charcoal: '#0A1128', 
        ink: '#050A1F',      
        orange: '#D4AF37',   
        warmwhite: '#F8F9FA',
        concrete: '#8A99AD', 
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