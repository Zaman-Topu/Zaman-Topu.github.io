/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{vue,js,ts}',
    './content/**/*.md',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Open Sans', 'ui-sans-serif', 'system-ui'],
        bangla: ['Anek Bangla', 'sans-serif'],
        display: ['Righteous', 'cursive'],
      },
    },
  },
  plugins: [],
}