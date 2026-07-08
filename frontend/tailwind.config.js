/** @type {import('tailwindcss').Config} */

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: '#c8a165',
        'gold-light': '#e8d5b5',
        'gold-pale': '#f6efe2',
        maroon: '#7a1f2d',
        'maroon-dark': '#4d121b',
        cream: '#fdfaf5',
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        inter: ['Inter', 'sans-serif'],
      },
    },
    theme: {
  extend: {
    fontFamily: {
      dancing: ['"Dancing Script"', 'cursive'],
      'great-vibes': ['"Great Vibes"', 'cursive'],
    },
  },
},
theme: {
  extend: {
    fontFamily: {
      dancing: ['"Dancing Script"', 'cursive'],
      'great-vibes': ['"Great Vibes"', 'cursive'],
    },
  },
}
  },
  plugins: [],
};