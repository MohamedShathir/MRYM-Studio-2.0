/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-cyan': '#00B4D8',    // Electric Blue
        'brand-pink': '#FF007F',    // Hot Pink
        'brand-yellow': '#FFD60A',  // Bright Yellow
        'brand-black': '#18181b',   // Ink Black
        'brand-white': '#ffffff',
        'brand-bg': '#f4f4f5',      // Light Grey Background
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'funky': '5px 5px 0px 0px #18181b', // Hard Black Shadow
      }
    },
  },
  plugins: [],
}