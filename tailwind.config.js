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
          950: '#020303',
          900: '#030504',
          850: '#080b0a',
          800: '#0f1412',
          700: '#161d1a',
          600: '#1f2924',
        },
        doom: {
          emerald: '#00ff66',
          neon: '#00df81',
          accent: '#10b981',
          mystic: '#2dd4bf',
          gunmetal: '#0f1412',
          titanium: '#1b221f',
          silver: '#e2e8f0',
          muted: '#8da399',
        },
      },
      fontFamily: {
        cinzel: ['"Cinzel"', 'serif'],
        display: ['"Orbitron"', '"Cinzel"', 'sans-serif'],
        heading: ['"Rajdhani"', '"Orbitron"', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        'doom-glow': '0 0 24px rgba(0, 255, 102, 0.25)',
        'doom-strong': '0 0 38px rgba(0, 255, 102, 0.38)',
        'doom-card': '0 18px 48px rgba(0, 0, 0, 0.85)',
        'doom-focus': '0 0 18px rgba(0, 255, 102, 0.28)',
      },
    },
  },
  plugins: [],
}
