/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eefbff',
          100: '#d9f6fb',
          400: '#42cad5',
          500: '#20aebc',
          600: '#168a9a',
          700: '#126f7f',
          900: '#0b3f50',
        },
        navy: '#0c3f91',
        ink: '#101828',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        poppins: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 20px 60px rgba(21, 46, 96, 0.12)',
        mockup: '0 24px 55px rgba(36, 66, 128, 0.18)',
      },
    },
  },
  plugins: [],
};
