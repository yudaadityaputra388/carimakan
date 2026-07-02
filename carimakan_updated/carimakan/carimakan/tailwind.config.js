/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#fff1f1',
          100: '#ffe1e1',
          200: '#ffc6c6',
          300: '#ffa3a3',
          400: '#ff7a7a',
          500: '#f8615f',
          600: '#e04545',
          700: '#b8302f',
          800: '#7a1f1f',
        },
        accent: {
          50:  '#fff8ed',
          100: '#ffefd3',
          200: '#ffd99a',
          300: '#ffbc5e',
          400: '#ffa030',
          500: '#ff8709',
          600: '#e06900',
        },
        cream: '#f6f6f6',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in':      'fadeIn 0.35s ease-out',
        'slide-in':     'slideIn 0.4s ease-out',
        'banner-slide': 'bannerSlide 0.5s ease-in-out',
        'pulse-badge':  'pulseBadge 2s ease-in-out infinite',
        'float':        'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn:      { from: { opacity: 0, transform: 'translateY(10px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        slideIn:     { from: { opacity: 0, transform: 'translateX(-10px)' }, to: { opacity: 1, transform: 'translateX(0)' } },
        bannerSlide: { from: { opacity: 0, transform: 'translateX(30px)' }, to: { opacity: 1, transform: 'translateX(0)' } },
        pulseBadge:  { '0%,100%': { transform: 'scale(1)' }, '50%': { transform: 'scale(1.08)' } },
        float:       { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-6px)' } },
      },
    },
  },
  plugins: [],
};
