/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        fun: ['Fredoka', 'Nunito', 'ui-rounded', 'system-ui', 'sans-serif'],
        sans: ['Nunito', 'system-ui', 'sans-serif'],
      },
      animation: {
        'bounce-short': 'bounce 0.5s ease-in-out 1',
        'pulse-short': 'pulse 0.5s ease-in-out 1',
        'float': 'float 3s ease-in-out infinite',
        'wiggle': 'wiggle 0.5s ease-in-out infinite',
        'pop-in': 'pop-in 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) both',
        'shake': 'shake 0.4s ease-in-out both',
        'float-up': 'float-up 0.9s ease-out forwards',
        'bounce-soft': 'bounce-soft 1.4s ease-in-out infinite',
        'confetti-pop': 'confetti-pop 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(-6deg)' },
          '75%': { transform: 'rotate(6deg)' },
        },
        'pop-in': {
          '0%': { opacity: '0', transform: 'scale(0.6)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%': { transform: 'translateX(-8px)' },
          '40%': { transform: 'translateX(8px)' },
          '60%': { transform: 'translateX(-6px)' },
          '80%': { transform: 'translateX(6px)' },
        },
        'float-up': {
          '0%': { opacity: '0', transform: 'translateY(12px) scale(0.8)' },
          '25%': { opacity: '1', transform: 'translateY(-6px) scale(1.06)' },
          '100%': { opacity: '0', transform: 'translateY(-42px) scale(0.95)' },
        },
        'bounce-soft': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        },
        'confetti-pop': {
          '0%': { opacity: '1', transform: 'translate(0, 0) scale(1) rotate(0deg)' },
          '100%': { opacity: '0', transform: 'translate(var(--tx), var(--ty)) scale(0.4) rotate(var(--rot, 240deg))' },
        },
      },
    },
  },
  plugins: [],
}
