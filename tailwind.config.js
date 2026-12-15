/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#F0F5FB',
          100: '#DCE7F4',
          200: '#B9CFE9',
          300: '#8FAFD9',
          400: '#5F8BC4',
          500: '#3D6BAC',
          600: '#2C5391',
          700: '#244276',
          800: '#1B325C',
          900: '#122545',
          950: '#0B1830',
        },
        azure: {
          50: '#EFF9FF',
          100: '#DCF1FE',
          200: '#B7E4FE',
          300: '#7DD1FD',
          400: '#38BDF8',
          500: '#0EA5E9',
          600: '#0284C7',
          700: '#036AA1',
        },
        gold: {
          400: '#F4C860',
          500: '#E8B23C',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['"Source Serif 4"', 'Georgia', 'serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(11, 24, 48, 0.06), 0 8px 24px -8px rgba(11, 24, 48, 0.12)',
        'card-hover': '0 2px 4px rgba(11, 24, 48, 0.08), 0 16px 40px -12px rgba(11, 24, 48, 0.22)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out both',
        'fade-in': 'fade-in 0.5s ease-out both',
        float: 'float 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
