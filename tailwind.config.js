/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
     "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0)'},
          '50%': { transform: 'translateY(10px)'}
        }
      }
    },
    animation: {
      floaty: 'floaty 1.5s ease-in-out infinite'
    }
  },
  plugins: [],
}

