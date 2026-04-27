/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#090806',
        ink: '#17120c',
        ember: '#c58a2a',
        gold: '#e7bd63',
        ivory: '#f7efe1',
        paper: '#fff8ec',
        smoke: '#9f9687',
      },
      fontFamily: {
        display: ['Georgia', 'ui-serif', 'serif'],
        body: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 60px rgba(231, 189, 99, 0.18)',
      },
    },
  },
  plugins: [],
};
