/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brandBlue: '#e8f4f8',
        brandPink: '#fdf2f8'
      }
    }
  },
  plugins: []
};
