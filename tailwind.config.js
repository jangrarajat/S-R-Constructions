/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'starry': '#032A52',    
        'buttermilk': '#FFEBC6',
        'lemon': '#FDB833',     
        'gold': '#B1740F',      
        'azul': '#2B7BDE',      
        ink: '#01182D',         
        charcoal: '#032A52',    
        warmwhite: '#FFEBC6',   
        concrete: '#8A9BA8',    
      },
      fontFamily: {
        display: ['"Archivo"', 'sans-serif'], // Wapas Archivo par set kiya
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