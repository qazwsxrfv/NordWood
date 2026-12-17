/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#292b28',
        muted: '#777971',
        cream: '#f8f7f4',
        sand: '#e8e1d7',
        wood: '#a77c55',
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Manrope', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 12px 40px rgba(41, 43, 40, 0.08)',
      },
    },
  },
  plugins: [],
}
