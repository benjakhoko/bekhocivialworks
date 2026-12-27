/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: '#171717',
        ink: '#0D0D0D',
        mist: '#F5F5F5',
        brand: {
          50: '#FFF7F0',
          100: '#FFEDE0',
          200: '#FFD6B5',
          300: '#FFB36B',
          400: '#FF9A3D',
          500: '#E87524',
          600: '#C45A12',
          700: '#9E460D',
          800: '#7C360A',
          900: '#5E2908',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'orange-gradient': 'linear-gradient(135deg, #E87524 0%, #FF9A3D 100%)',
        'orange-cta': 'linear-gradient(135deg, #9E460D 0%, #C45A12 55%, #E87524 120%)',
        'orange-ember': 'linear-gradient(135deg, #9E460D 0%, #C45A12 55%, #E87524 115%)',
        'orange-soft': 'linear-gradient(135deg, rgba(232,117,36,0.14) 0%, rgba(255,154,61,0.04) 100%)',
      },
      boxShadow: {
        card: '0 10px 35px -12px rgba(23,23,23,0.12)',
        glow: '0 16px 40px -14px rgba(232,117,36,0.55)',
      },
      keyframes: {
        'pulse-ring': {
          '0%': { transform: 'scale(1)', opacity: '0.55' },
          '80%, 100%': { transform: 'scale(1.7)', opacity: '0' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        'pulse-ring': 'pulse-ring 2.4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'float-slow 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
