/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pokemon: {
          blue: '#3B4CCA',
          yellow: '#FFDE00',
          red: '#FF0000',
          orange: '#FF6B35',
        }
      },
      fontFamily: {
        pokemon: ['Poppins', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

