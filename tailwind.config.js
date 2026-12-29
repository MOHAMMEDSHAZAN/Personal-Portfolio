/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        midnight: {
          bg: 'var(--bg-primary)',
          secondary: 'var(--bg-secondary)',
          card: 'var(--bg-card)',
          elevated: 'var(--bg-elevated)',
          border: 'var(--border-subtle)',
        },
        accent: {
          blue: 'rgb(var(--accent-primary) / <alpha-value>)',
          cyan: 'rgb(var(--accent-secondary) / <alpha-value>)',
          indigo: 'rgb(var(--accent-tertiary) / <alpha-value>)',
        },
        text: {
          primary: 'var(--text-primary)',
          secondary: 'var(--text-secondary)',
        },
        status: {
          success: '#22c55e',
          warning: '#f59e0b',
          error: '#ef4444',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'midnight-radial':
          'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(158, 37, 235, 0.18), transparent 70%)',
        'cyan-glow':
          'radial-gradient(circle at center, rgba(133, 34, 238, 0.14), transparent 70%)',
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(14, 5, 20, 0.45)',
        'glow-blue': '0 0 40px -10px rgba(158, 37, 235, 0.35)',
        'glow-cyan': '0 0 40px -10px rgba(133, 34, 238, 0.3)',
      },
      animation: {
        'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        float: 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 28s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
