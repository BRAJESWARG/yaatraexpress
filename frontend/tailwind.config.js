/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Sora', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Warm sunset accent — the brand colour
        ember: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
        },
        // Deep forest green secondary
        forest: {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#064e3b',
          950: '#022c22',
        },
        // Near-black backgrounds with a green-grey tint
        ink: {
          50: '#f6f7f6',
          100: '#e3e6e4',
          200: '#c7cdc9',
          300: '#a3aca6',
          400: '#7a857e',
          500: '#5d6862',
          600: '#49534e',
          700: '#3c4440',
          800: '#2b302d',
          900: '#181c1a',
          950: '#0b0f0d',
        },
        sand: '#f5f1e8',
      },
      boxShadow: {
        glow: '0 0 60px -15px rgba(249, 115, 22, 0.45)',
        card: '0 20px 50px -20px rgba(0, 0, 0, 0.45)',
      },
      backgroundImage: {
        'hero-fade': 'linear-gradient(to bottom, rgba(11,15,13,0.2) 0%, rgba(11,15,13,0.55) 55%, rgba(11,15,13,0.95) 100%)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'bounce-slow': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(8px)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease-out both',
        float: 'float 6s ease-in-out infinite',
        'bounce-slow': 'bounce-slow 2.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
