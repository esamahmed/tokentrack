/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        tt: {
          navy:      '#1a2b5f',
          navylight: '#2d4a9e',
          navydark:  '#111d3f',
          gold:      '#c8972b',
          goldlight: '#f0c050',
          goldfaint: '#fdf6e3',
          gray:      '#f5f6f8',
          border:    '#e2e5ed',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    }
  },
  plugins: []
}