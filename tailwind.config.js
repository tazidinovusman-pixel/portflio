/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // <--- Эта строка обязательна!
  theme: {
    extend: {},
  },
  plugins: [],
}