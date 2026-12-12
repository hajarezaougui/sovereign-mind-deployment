import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: 'rgb(var(--bg-canvas) / <alpha-value>)',
        surface: {
          DEFAULT: 'rgb(var(--bg-surface) / <alpha-value>)',
          2: 'rgb(var(--bg-surface-2) / <alpha-value>)',
        },
        ink: {
          primary: 'rgb(var(--text-primary) / <alpha-value>)',
          secondary: 'rgb(var(--text-secondary) / <alpha-value>)',
          tertiary: 'rgb(var(--text-tertiary) / <alpha-value>)',
          disabled: 'rgb(var(--text-disabled) / <alpha-value>)',
        },
        graphite: {
          soft: 'rgb(var(--graphite-soft) / <alpha-value>)',
        },
        accent: {
          intel: 'rgb(var(--accent-intel) / <alpha-value>)',
          positive: 'rgb(var(--accent-positive) / <alpha-value>)',
          strategic: 'rgb(var(--accent-strategic) / <alpha-value>)',
          critical: 'rgb(var(--accent-critical) / <alpha-value>)',
        },
        sev: {
          info: 'rgb(var(--sev-info) / <alpha-value>)',
          watch: 'rgb(var(--sev-watch) / <alpha-value>)',
          elevated: 'rgb(var(--sev-elevated) / <alpha-value>)',
          critical: 'rgb(var(--sev-critical) / <alpha-value>)',
        },
        hairline: 'rgb(var(--border-hairline) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        'display-xl': ['40px', { lineHeight: '48px', letterSpacing: '-0.02em', fontWeight: '600' }],
        'display-l': ['28px', { lineHeight: '36px', letterSpacing: '-0.01em', fontWeight: '600' }],
        'title-l': ['20px', { lineHeight: '28px', letterSpacing: '-0.005em', fontWeight: '600' }],
        'title-m': ['16px', { lineHeight: '24px', letterSpacing: '0', fontWeight: '600' }],
        'body-l': ['15px', { lineHeight: '22px', letterSpacing: '0', fontWeight: '450' }],
        'body-m': ['14px', { lineHeight: '20px', letterSpacing: '0', fontWeight: '450' }],
        label: ['12px', { lineHeight: '16px', letterSpacing: '0.04em', fontWeight: '500' }],
        'mono-data': ['13px', { lineHeight: '18px', letterSpacing: '0', fontWeight: '450' }],
      },
      borderRadius: {
        xs: '4px',
        sm: '8px',
        md: '12px',
        lg: '16px',
        xl: '24px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(20,22,28,0.04), 0 8px 24px -12px rgba(20,22,28,0.08)',
        glass: '0 12px 40px -16px rgba(20,22,28,0.18)',
        focus: '0 0 0 3px rgba(46,107,230,0.18)',
      },
      backdropBlur: {
        glass: '20px',
      },
      keyframes: {
        'pulse-soft': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(46,107,230,0)' },
          '50%': { boxShadow: '0 0 0 6px rgba(46,107,230,0.18)' },
        },
        'pulse-sev': {
          '0%, 100%': { boxShadow: '0 0 0 0 currentColor' },
          '50%': { boxShadow: '0 0 0 8px currentColor', opacity: '0.6' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'pulse-soft': 'pulse-soft 2.4s ease-in-out infinite',
        'pulse-sev': 'pulse-sev 1.6s ease-in-out infinite',
        marquee: 'marquee 60s linear infinite',
        'fade-in-up': 'fade-in-up 240ms cubic-bezier(0.22, 1, 0.36, 1)',
        shimmer: 'shimmer 2.4s linear infinite',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
