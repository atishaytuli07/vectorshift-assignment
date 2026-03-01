/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'vs-purple': '#D1BEFF',
        'vs-green': '#BEFFCB',
        'vs-dark': '#241F23',
      },
    },
  },
  plugins: [],
}
