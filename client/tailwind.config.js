/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#effaf8',
          100: '#d7f2ec',
          200: '#b1e4da',
          500: '#167d75',
          600: '#0f625c',
          700: '#0d4e4a',
          800: '#0b3b39',
          900: '#082c2b',
          950: '#051d1c',
        },
        ivory: {
          50: '#fdfcf9',
          100: '#f8f5ee',
          200: '#efe9dc',
        },
      },
      boxShadow: {
        editorial: '0 18px 45px -15px rgba(8, 44, 43, 0.14), 0 4px 12px -4px rgba(8, 44, 43, 0.06)',
        panel: '0 24px 64px -12px rgba(5, 29, 28, 0.28), 0 8px 20px -6px rgba(5, 29, 28, 0.12)',
      },
    },
  },
  plugins: [],
};
