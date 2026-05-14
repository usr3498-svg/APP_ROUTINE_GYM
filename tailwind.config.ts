import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        // Fuente principal display (titulares)
        display: ['var(--font-display)', 'sans-serif'],
        // Fuente cuerpo
        body: ['var(--font-body)', 'sans-serif'],
      },
      colors: {
        // Paleta principal oscura estilo premium fitness
        ink: {
          950: '#08090d',
          900: '#0e1016',
          800: '#161820',
          700: '#1e2029',
          600: '#282b38',
          500: '#363a4a',
        },
        // Acento lima eléctrico
        lime: {
          400: '#d4f04c',
          300: '#e2f87a',
          200: '#eefaaa',
        },
        // Acento secundario (naranja)
        ember: {
          500: '#f97316',
          400: '#fb923c',
        },
        // Texto
        chalk: {
          100: '#f4f5f7',
          200: '#d1d4db',
          400: '#8b909e',
          600: '#555a6a',
        },
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        card: '0 1px 3px rgba(0,0,0,0.4), 0 8px 32px rgba(0,0,0,0.3)',
        glow: '0 0 24px rgba(212,240,76,0.15)',
        'glow-sm': '0 0 12px rgba(212,240,76,0.1)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
        'scale-in': 'scaleIn 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
