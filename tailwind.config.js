/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        lavender: {
          50: '#F4F0FA',
          100: '#EDE6F7',
          200: '#D9CCEC',
          300: '#C3B0DE',
          400: '#AF97CF',
          500: '#9B85C4',
          600: '#7E68AC',
          700: '#655093',
          800: '#4E3D73',
          900: '#3B2E5A',
        },
        gold: {
          light: '#E8D6B0',
          stucco: '#C9A15E',
          dark: '#A87F3D',
          deep: '#7A5E2E',
        },
        cream: '#FBF8F3',
        ink: '#3A3440',
        warmgray: '#6B6570',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Jost', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.25em',
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(78, 61, 115, 0.18)',
        card: '0 6px 24px -8px rgba(78, 61, 115, 0.14)',
      },
      maxWidth: {
        content: '72rem',
      },
    },
  },
  plugins: [],
};
