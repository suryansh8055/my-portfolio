/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#020504',
          900: '#050505',
          850: '#0a0c0a',
          800: '#111412',
          700: '#161b18',
          600: '#1f2622',
        },
        doom: {
          emerald: '#00ff66',
          neon: '#00df81',
          accent: '#10b981',
          deep: '#041c10',
          panel: '#030d08',
          card: '#111412',
          muted: '#8ea296',
          silver: '#e5e7eb',
        },
      },
      fontFamily: {
        display: ['"Orbitron"', '"Space Grotesk"', 'sans-serif'],
        heading: ['"Space Grotesk"', '"Inter"', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        'doom-glow': '0 0 22px rgba(0, 223, 129, 0.25)',
        'doom-strong': '0 0 36px rgba(0, 255, 102, 0.35)',
        'doom-card': '0 16px 45px rgba(0, 0, 0, 0.75)',
        'doom-focus': '0 0 15px rgba(0, 223, 129, 0.25)',
      },
      animation: {
        'pulse-slow': 'pulse 3.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scan-line': 'scanLine 8s linear infinite',
      },
      keyframes: {
        scanLine: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
      },
    },
  },
  plugins: [],
}
