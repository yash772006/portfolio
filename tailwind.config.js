/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        black: '#000000',
        yellow: {
          300: '#fcd34d',
          400: '#facc15',
          500: '#eab308',
          700: '#854d0e',
          800: '#713f12',
          900: '#422006',
        },
      },
    },
  },
  plugins: [],
}
