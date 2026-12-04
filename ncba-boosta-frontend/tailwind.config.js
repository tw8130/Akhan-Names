/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  important: '#root', // This ensures Tailwind's utility classes override MUI's default styles
  theme: {
    extend: {
      colors: {
        'ncba-brown': '#3F3532',
        'ncba-yellow': '#F9A826',
        'ncba-dark': '#2A2422',
        'ncba-light': '#F5F5F5'
      }
    },
  },
  plugins: [],
}
