/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        botanical: {
          50: '#f3f8f4',
          100: '#e2f0e5',
          200: '#c5e1cc',
          300: '#98caa6',
          400: '#64ac7a',
          500: '#3f8f59',
          600: '#2d7244',
          700: '#245b38',
          800: '#1f492f',
          900: '#1a3c28',
        },
      },
      fontFamily: {
        sans: [
          '"Noto Sans TC"',
          '"PingFang TC"',
          '"Microsoft JhengHei"',
          'system-ui',
          '-apple-system',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
};
