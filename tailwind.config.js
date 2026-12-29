/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#1d2b2a',
        muted: '#4d5e5c',
        sea: '#17433f',
        dawn: '#e4eeee',
        // The two sides of every change: structures (outer) and mindsets (inner)
        outer: '#e2edf2',
        inner: '#fbecd9',
        // The four rings, one for each barrier to peace
        sovereignty: '#3a83a5',
        resources: '#7f9a3e',
        competition: '#e69440',
        freerider: '#b85f80',
      },
      fontFamily: {
        // Rubik has Latin, Cyrillic, Arabic and Hebrew letters. Chinese uses the reader's own fonts.
        sans: ['Rubik Variable', 'PingFang SC', 'Microsoft YaHei', 'Noto Sans CJK SC', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
