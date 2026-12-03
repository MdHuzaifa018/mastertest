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
          DEFAULT: '#3A22BF',
          dark: '#2D1A99',
          grad: '#5A3FE0',
          grad2: '#6A4BFF',
          light: '#9186E1',
          bg: 'rgba(58, 34, 191, 0.1)',
        },
        coral: {
          DEFAULT: '#FF5A5F',
          bg: 'rgba(255, 90, 95, 0.1)',
        },
        gold: {
          DEFAULT: '#FBBF24',
          deep: '#D99815',
        },
        lavender: {
          surface: '#ECE9F9',
          border: '#CAC4ED',
          wash: '#F6F4FF',
        },
        indigoDeep: {
          800: '#2A1A86',
          900: '#181042',
          950: '#0F0B26',
          footer: '#0B0F24',
        },
        // Preserved semantic aliases for existing subpages & CBT workspace
        navy: {
          50: '#F6F4FF',
          100: '#ECE9F9',
          200: '#CAC4ED',
          300: '#9186E1',
          400: '#7668D6',
          500: '#5A3FE0',
          600: '#3A22BF',
          700: '#2D1A99',
          800: '#2A1A86',
          900: '#181042',
          950: '#0B0F24',
        },
        cobalt: {
          50: '#F6F4FF',
          100: '#ECE9F9',
          200: '#CAC4ED',
          300: '#9186E1',
          400: '#6A4BFF',
          500: '#5A3FE0',
          600: '#3A22BF',
          700: '#2D1A99',
          800: '#221478',
          900: '#181042',
        },
        surface: {
          canvas: '#F8FAFC',
          card: '#FFFFFF',
          muted: '#F1F5F9',
          border: '#E2E8F0',
          purple: '#ECE9F9',
        },
      },
      boxShadow: {
        card: '0 1px 3px rgba(0, 0, 0, 0.06), 0 1px 2px -1px rgba(0, 0, 0, 0.06)',
        'card-hover': '0 12px 28px -12px rgba(58, 34, 191, 0.25)',
        'cta-glow': '0 12px 28px -12px rgba(58, 34, 191, 0.6)',
        'cta-glow-lg': '0 16px 36px -12px rgba(58, 34, 191, 0.6)',
        popover: '0 24px 60px -20px rgba(58, 34, 191, 0.35)',
        bento: '0 30px 70px -30px rgba(28, 18, 90, 0.7)',
        elevated: '0 20px 40px -12px rgba(24, 16, 66, 0.16)',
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
          '0%': { boxShadow: '0 0 0 0 rgba(255, 90, 95, 0.5)' },
          '70%': { boxShadow: '0 0 0 8px rgba(255, 90, 95, 0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(255, 90, 95, 0)' },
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
