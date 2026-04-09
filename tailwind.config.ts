import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          red:    '#ff3131',
          flame:  '#ff0000',
          coral:  '#da665c',
          black:  '#0a0a0a',
          white:  '#ffffff',
          gray:   {
            50:  '#fafafa',
            100: '#f4f4f5',
            200: '#e4e4e7',
            300: '#d4d4d8',
            400: '#a1a1aa',
            500: '#71717a',
            600: '#52525b',
            700: '#3f3f46',
            800: '#27272a',
            900: '#18181b',
          },
        },
      },
      fontFamily: {
        sans:  ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'fluid-sm':  'clamp(0.875rem, 2vw, 1rem)',
        'fluid-md':  'clamp(1rem, 2.5vw, 1.25rem)',
        'fluid-lg':  'clamp(1.25rem, 3vw, 1.75rem)',
        'fluid-xl':  'clamp(1.75rem, 4vw, 2.5rem)',
        'fluid-2xl': 'clamp(2.5rem, 6vw, 4rem)',
        'fluid-3xl': 'clamp(3rem, 8vw, 6rem)',
        'fluid-hero': 'clamp(3.5rem, 10vw, 8rem)',
      },
      borderRadius: {
        card: '1.5rem',
        pill: '9999px',
      },
      boxShadow: {
        'card-hover': '0 20px 60px -10px rgba(255, 49, 49, 0.15)',
        'red-glow':   '0 0 40px rgba(255, 49, 49, 0.2)',
      },
      animation: {
        'pulse-slow':   'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-up':      'fadeUp 0.6s ease forwards',
        'count-in':     'countIn 0.4s ease forwards',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        countIn: {
          '0%':   { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
