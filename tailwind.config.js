/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      screens: {
        'xs': '480px',
      },
      colors: {
        primary: {
          50:  '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#ffb400',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
        },
        dark: {
          bg:      '#000000',
          card:    '#121212',
          border:  '#27272a',
          text:    '#ffffff',
          muted:   '#a1a1aa',
        },
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        inter:   ['Inter',   'sans-serif'],
        outfit:  ['Outfit',  'sans-serif'],
      },
      backgroundImage: {
        'gradient-primary':   'linear-gradient(135deg, #d97706 0%, #ffb400 50%, #fbbf24 100%)',
        'gradient-dark':      'linear-gradient(135deg, #000000 0%, #121212 100%)',
      },
      boxShadow: {
        'glow':          '0 0 20px rgba(255, 180, 0, 0.4)',
        'glow-lg':       '0 0 40px rgba(255, 180, 0, 0.3)',
      },
    },
  },
  plugins: [],
};
