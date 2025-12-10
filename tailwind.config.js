/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-yellow': '#FFC20E',   // For "Spice & Tradition"
        'brand-orange': '#FF4D00',   // For "Paneer" text
        'brand-dark': '#0f0f0f',     
        'brand-gold': '#D4AF37',     
        'navbar-gold': '#F4C430',    // Navbar Button Color
      },
      fontFamily: {
        // 1. For "Paneer & Mixed Veggies" (Thick Sans)
        display: ['"Anton"', 'sans-serif'], 
        
        // 2. For "A Journey of Spice..." (Elegant Serif)
        serif: ['"Playfair Display"', 'serif'],
        
        // 3. For "KABAB ADDA" Navbar Logo (Decorative)
        royal: ['"Cinzel Decorative"', 'cursive'], 
        
        // 4. For Body text / Navbar Links
        sans: ['"Lato"', 'sans-serif'],
      },
      backgroundImage: {
        'pattern-mandala': "url('https://www.transparenttextures.com/patterns/black-scales.png')",
      }
    },
  },
  plugins: [],
}