/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",        // যদি root এ index.html থাকে
    "./src/**/*.{html,js}" // src ফোল্ডারের সব html, js ফাইল
  ],
  theme: {
    extend: {
      colors: {
        clifford: '#da373d',
        'bike-primary': '#E76F51',
      },
    },
  },
  plugins: [],
}
