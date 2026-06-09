/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        ink: {
          50:  '#f0f0f2',
          100: '#d9d9e0',
          200: '#b3b3c2',
          300: '#8c8ca3',
          400: '#666685',
          500: '#404066',
          600: '#33334f',
          700: '#262638',
          800: '#191922',
          900: '#0d0d11',
          950: '#07070a',
        },
        acid: {
          DEFAULT: '#7fffd4', // aquamarine — the signature
          dim:    '#5ed4ad',
          muted:  '#2a5c4a',
        },
        ember: '#ff6b35',
      },
      backgroundImage: {
        'grid-ink': 'linear-gradient(rgba(127,255,212,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(127,255,212,0.04) 1px, transparent 1px)',
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
      backgroundSize: {
        'grid': '40px 40px',
      },
      animation: {
        'spin-slow': 'spin 8s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'blink': 'blink 1s step-end infinite',
        'slide-up': 'slideUp 0.5s ease-out',
        'fade-in': 'fadeIn 0.5s ease-out',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(127,255,212,0.2)' },
          '50%':      { boxShadow: '0 0 40px rgba(127,255,212,0.5)' },
        },
      },
      boxShadow: {
        'acid-sm': '0 0 12px rgba(127,255,212,0.25)',
        'acid':    '0 0 30px rgba(127,255,212,0.35)',
        'acid-lg': '0 0 60px rgba(127,255,212,0.45)',
        'card':    '0 4px 24px rgba(0,0,0,0.4)',
        'card-hover': '0 8px 40px rgba(0,0,0,0.6)',
      },
    },
  },
  plugins: [],
}
