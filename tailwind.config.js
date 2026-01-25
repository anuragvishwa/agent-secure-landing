/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0a',
        canvas: '#0a0a0a',
        surface: '#111111',
        border: 'rgba(255, 255, 255, 0.1)',
        'border-hover': 'rgba(255, 255, 255, 0.2)',
        foreground: '#ffffff',
        muted: 'rgba(255, 255, 255, 0.6)',
        secondary: '#22c55e',
        danger: '#ef4444',
        warning: '#f59e0b',
        primary: {
          DEFAULT: '#22c55e',
          foreground: '#0a0a0a',
        },
        accent: {
          DEFAULT: '#22c55e',
          foreground: '#0a0a0a',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Georgia', 'Times New Roman', 'serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'blink': 'blink 1s steps(2, start) infinite',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}
