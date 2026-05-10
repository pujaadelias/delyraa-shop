/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'delyraa-pink': {
          50: '#fff5f7',
          100: '#ffeef2',
          200: '#ffdce5',
          300: '#ffb7c5', // Baby pink
          400: '#ffa1b8',
          500: '#f87191',
        },
        'delyraa-lavender': {
          50: '#f5f3ff',
          100: '#ede9fe',
          200: '#ddd6fe',
          300: '#c4b5fd',
          400: '#e0d7ff', // Soft lavender
          500: '#a78bfa',
          600: '#7c3aed',
        },
        'delyraa-peach': {
          50: '#fffaf5',
          100: '#ffecd2', // Pastel peach
          200: '#fde0b7',
          300: '#feb2b2',
          400: '#fbd38d',
          500: '#f6ad55',
        },
        'delyraa-cream': {
          50: '#fdfbf7', // Cream white
          100: '#f9f5f0',
          200: '#f3efea',
          300: '#ece7e2',
          400: '#e5e0db',
          500: '#dfd9d4',
        }
      },
      fontFamily: {
        'playfair': ['"Playfair Display"', 'serif'],
        'inter': ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
        'soft-lg': '0 10px 30px -5px rgba(0, 0, 0, 0.08)',
      }
    },
  },
  plugins: [],
}
