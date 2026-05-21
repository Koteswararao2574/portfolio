/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
      },
      colors: {
        accent: {
          1: '#7c6af7',
          2: '#e96bf5',
          3: '#43e8d8',
        },
        dark: {
          bg:   '#0a0a0f',
          bg2:  '#111118',
          card: '#15151e',
        },
        light: {
          bg:   '#f5f4ff',
          bg2:  '#ededfa',
          card: '#ffffff',
        },
      },
      animation: {
        'blob-float': 'blobFloat 8s ease-in-out infinite',
        'spin-slow':  'spin 20s linear infinite',
        'chip-float': 'chipFloat 4s ease-in-out infinite',
        'pulse-dot':  'pulseDot 2s ease-in-out infinite',
      },
      keyframes: {
        blobFloat: {
          '0%,100%': { transform: 'translate(0,0) scale(1)' },
          '33%':     { transform: 'translate(20px,-20px) scale(1.05)' },
          '66%':     { transform: 'translate(-15px,15px) scale(0.95)' },
        },
        chipFloat: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%':     { transform: 'translateY(-8px)' },
        },
        pulseDot: {
          '0%,100%': { opacity: 1, transform: 'scale(1)' },
          '50%':     { opacity: 0.5, transform: 'scale(0.8)' },
        },
      },
    },
  },
  plugins: [],
};
