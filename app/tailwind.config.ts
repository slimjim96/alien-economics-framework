import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans:  ['var(--font-inter)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['var(--font-playfair)', 'ui-serif', 'Georgia', 'serif'],
        mono:  ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        atlas: {
          950: '#060a14',
          900: '#090d1a',
          800: '#0f1729',
          700: '#111827',
          600: '#1a2540',
          500: '#2a3a60',
        },
        earth: {
          amber:  '#d4891f',
          forest: '#3d7a3d',
          river:  '#4a90d9',
          soil:   '#8b6914',
          storm:  '#8e44ad',
          ember:  '#c0392b',
        },
      },
      animation: {
        'pulse-slow':   'pulse 3s ease-in-out infinite',
        'spin-slow':    'spin 8s linear infinite',
        'fade-in':      'fadeIn 0.5s ease-out both',
        'slide-up':     'slideUp 0.4s ease-out both',
        'slide-right':  'slideRight 0.4s ease-out both',
        'float':        'float 4s ease-in-out infinite',
        'glow-pulse':   'glowPulse 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn:     { from: { opacity: '0' }, to: { opacity: '1' } },
        slideUp:    { from: { opacity: '0', transform: 'translateY(16px)' },  to: { opacity: '1', transform: 'translateY(0)' } },
        slideRight: { from: { opacity: '0', transform: 'translateX(24px)' }, to: { opacity: '1', transform: 'translateX(0)' } },
        float:      { '0%,100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-8px)' } },
        glowPulse:  { '0%,100%': { opacity: '0.4' }, '50%': { opacity: '0.9' } },
      },
    },
  },
  plugins: [],
}

export default config
