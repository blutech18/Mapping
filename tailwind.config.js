/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2A4E3A',
          dark: '#1E3A29',
          light: '#467356',
          gradient: {
            start: '#1B4332',
            middle: '#2D6A4F',
            end: '#40916C'
          }
        },
        secondary: {
          DEFAULT: '#2A4365',
          light: '#3B5F94',
          gradient: {
            start: '#184E77',
            middle: '#1E6091',
            end: '#1A759F'
          }
        },
        accent: '#BF8C60',
        success: '#059669',
        warning: '#D97706',
        error: '#B91C1C',
      },
      fontFamily: {
        heading: ['Lora', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, var(--tw-gradient-stops))',
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
};