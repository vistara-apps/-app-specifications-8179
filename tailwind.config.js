/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cyber-dark': 'hsl(240, 10%, 4%)',
        'cyber-surface': 'hsl(240, 10%, 8%)',
        'cyber-text': 'hsl(220, 10%, 90%)',
        'cyber-text-secondary': 'hsl(220, 5%, 60%)',
        'cyber-accent': 'hsl(142, 76%, 50%)',
        'cyber-primary': 'hsl(142, 76%, 36%)',
        'cyber-error': 'hsl(0, 80%, 65%)',
        'cyber-warning': 'hsl(45, 95%, 55%)',
        'cyber-blue': 'hsl(200, 100%, 50%)',
        'cyber-purple': 'hsl(280, 100%, 60%)',
      },
      boxShadow: {
        'cyber-card': '0 8px 24px hsla(142, 76%, 36%, 0.12)',
        'cyber-button': '0 4px 12px hsla(142, 76%, 36%, 0.2)',
        'cyber-glow': '0 0 20px hsla(142, 76%, 50%, 0.5)',
        'cyber-glow-blue': '0 0 20px hsla(200, 100%, 50%, 0.5)',
        'cyber-glow-purple': '0 0 20px hsla(280, 100%, 60%, 0.5)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px hsla(142, 76%, 50%, 0.5)' },
          '100%': { boxShadow: '0 0 20px hsla(142, 76%, 50%, 0.8)' },
        },
      },
    },
  },
  plugins: [],
}