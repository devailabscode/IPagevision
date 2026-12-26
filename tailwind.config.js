/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './index.tsx', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'sans-serif'] },
      colors: {
        'brand-orange': '#f97316',
        'brand-orange-dark': '#ea580c',
        'brand-secondary': '#0033a1',
      },
    },
  },
};
