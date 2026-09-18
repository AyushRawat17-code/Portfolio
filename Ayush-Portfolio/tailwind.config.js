/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
      },
      zIndex: {
        9999: '9999',
        9998: '9998',
      },
      borderColor: {
        DEFAULT: 'hsl(var(--border))',
      },
      transitionTimingFunction: {
        'in-out-expo': 'cubic-bezier(0.85, 0, 0.15, 1)',
      },
      animation: {
        'pulse-slow': 'pulse 2.5s infinite',
        'fade-in': 'fadeIn 0.6s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0, transform: 'scale(0.95)' },
          '100%': { opacity: 1, transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
}


