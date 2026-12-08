/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: [
          '"Bricolage Grotesque"',
          '"Noto Sans"',
          '"Noto Sans Devanagari"',
          'system-ui',
          'sans-serif',
        ],
        sans: [
          '"Noto Sans"',
          '"Noto Sans Devanagari"',
          'system-ui',
          '-apple-system',
          'sans-serif',
        ],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      colors: {
        primary: {
          DEFAULT: '#005CE6',
          dark: '#003E9E',
          grad: '#0077FF',
          grad2: '#00A6FF',
          light: '#38B6FF',
          bg: 'rgba(0, 92, 230, 0.1)',
        },
        coral: {
          DEFAULT: '#FF6D00',
          bg: 'rgba(255, 109, 0, 0.1)',
        },
        gold: {
          DEFAULT: '#FFB300',
          deep: '#D97706',
        },
        // Cool Ice-Blue surfaces (replacing purple/lavender across all components)
        lavender: {
          surface: '#E6F0FF',
          border: '#C4DAFA',
          wash: '#F4F8FF',
        },
        indigoDeep: {
          800: '#0A276B',
          900: '#061844',
          950: '#041030',
          footer: '#041030',
        },
        // Semantic aliases aligned to ExamNexa Midnight Navy + Electric Blue
        navy: {
          50: '#F4F8FF',
          100: '#E6F0FF',
          200: '#C4DAFA',
          300: '#38B6FF',
          400: '#00A6FF',
          500: '#0077FF',
          600: '#005CE6',
          700: '#003E9E',
          800: '#0A276B',
          900: '#061844',
          950: '#041030',
        },
        cobalt: {
          50: '#F4F8FF',
          100: '#E6F0FF',
          200: '#C4DAFA',
          300: '#38B6FF',
          400: '#00A6FF',
          500: '#0077FF',
          600: '#005CE6',
          700: '#003E9E',
          800: '#0A276B',
          900: '#061844',
        },
        surface: {
          canvas: '#F4F8FF',
          card: '#FFFFFF',
          muted: '#F1F5F9',
          border: '#E2E8F0',
          purple: '#E6F0FF',
        },
      },
      boxShadow: {
        card: '0 1px 3px rgba(4, 16, 48, 0.06), 0 1px 2px -1px rgba(4, 16, 48, 0.06)',
        'card-hover': '0 12px 28px -12px rgba(0, 92, 230, 0.24)',
        'cta-glow': '0 12px 28px -12px rgba(0, 92, 230, 0.55)',
        'cta-glow-lg': '0 16px 36px -12px rgba(0, 92, 230, 0.55)',
        popover: '0 24px 60px -20px rgba(4, 16, 48, 0.35)',
        bento: '0 30px 70px -30px rgba(4, 16, 48, 0.72)',
        elevated: '0 20px 40px -12px rgba(4, 16, 48, 0.16)',
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'modal-in': {
          '0%': { opacity: '0', transform: 'scale(0.97) translateY(6px)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
        'tr-pulse': {
          '0%': { boxShadow: '0 0 0 0 rgba(255, 109, 0, 0.5)' },
          '70%': { boxShadow: '0 0 0 8px rgba(255, 109, 0, 0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(255, 109, 0, 0)' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 240ms ease-out both',
        'modal-in': 'modal-in 200ms ease-out both',
        'tr-pulse': 'tr-pulse 2.4s ease-out infinite',
      },
    },
  },
  plugins: [],
};
