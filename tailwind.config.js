/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        syne:  ['Syne', 'sans-serif'],
        mono:  ['Space Mono', 'monospace'],
        body:  ['DM Sans', 'sans-serif'],
      },
      colors: {
        bg:      '#060810',
        bg2:     '#0a0e1a',
        bg3:     '#0f1526',
        cyan:    '#00e5ff',
        cyan2:   '#00b8d9',
        green:   '#39ff6e',
        purple:  '#8b5cf6',
        gold:    '#fbbf24',
        muted:   '#64748b',
        border:  'rgba(0,229,255,0.12)',
      },
      animation: {
        'fade-up':     'fadeUp 0.7s ease forwards',
        'fade-left':   'fadeLeft 0.7s ease forwards',
        'glow-pulse':  'glowPulse 2s ease-in-out infinite',
        'line-grow':   'lineGrow 2s ease-in-out infinite',
        'float':       'float 6s ease-in-out infinite',
        'scan':        'scan 3s linear infinite',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        fadeLeft: {
          from: { opacity: '0', transform: 'translateX(30px)' },
          to:   { opacity: '1', transform: 'translateX(0)' },
        },
        glowPulse: {
          '0%,100%': { boxShadow: '0 0 12px rgba(0,229,255,0.4)' },
          '50%':     { boxShadow: '0 0 28px rgba(0,229,255,0.8), 0 0 50px rgba(0,229,255,0.3)' },
        },
        lineGrow: {
          '0%,100%': { width: '30px', opacity: '0.5' },
          '50%':     { width: '60px', opacity: '1' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%':     { transform: 'translateY(-12px)' },
        },
        scan: {
          from: { transform: 'translateY(-100%)' },
          to:   { transform: 'translateY(100vh)' },
        },
      },
      backdropBlur: { xs: '4px' },
      boxShadow: {
        glow:        '0 0 20px rgba(0,229,255,0.3)',
        'glow-lg':   '0 0 40px rgba(0,229,255,0.5)',
        'glow-green':'0 0 20px rgba(57,255,110,0.3)',
        'glow-purple':'0 0 20px rgba(139,92,246,0.3)',
      },
    },
  },
  plugins: [],
}
