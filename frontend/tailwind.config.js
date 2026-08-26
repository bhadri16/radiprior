/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        toji: {
          bg: '#050505',
          card: '#0a0a0a',
          surface: '#101010',
          hover: '#151515',
          border: '#1a1a1a',
          borderLight: '#262626',
          cyan: '#00f2fe',
          cyanGlow: 'rgba(0, 242, 254, 0.2)',
          red: '#ef4444',
          amber: '#f59e0b',
          emerald: '#10b981',
        }
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Space Mono', 'Consolas', 'monospace'],
        sans: ['Inter', 'Space Grotesk', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
