/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        parchment: {
          50: '#FDFBF7',
          100: '#FAF5EA',
          200: '#F4EBDA',
          300: '#EDE0C8',
          400: '#E2CEAA',
          500: '#D5BC8F',
          600: '#C2A26F',
          DEFAULT: '#F5ECD7',
          aged: '#EAD9BC',
          border: '#D1BB93',
          dark: '#DEC79E',
        },
        ink: {
          950: '#140B05',
          900: '#23150B',
          800: '#2E1C0F',
          700: '#3E2716',
          600: '#52351E',
          500: '#6E482A',
          400: '#8E623E',
          DEFAULT: '#26170D',
          charcoal: '#3B2616',
          wash: '#705139',
          faded: '#997354',
        },
        wood: {
          light: '#8B5628',
          DEFAULT: '#5C3413',
          dark: '#381D08',
          roller: '#4D2B0F',
          cap: '#C6933A',
          brass: '#DFB15B',
        },
        hanko: {
          DEFAULT: '#B92E15',
          bright: '#D3391C',
          dark: '#851C09',
          red: '#C0392B',
        },
        konoha: {
          DEFAULT: '#2F4F38',
          leaf: '#1E3825',
          moss: '#42694E',
          bamboo: '#5E8669',
        },
        chakra: {
          orange: '#D95A00',
          fire: '#B92E15',
          flame: '#C97316',
          amber: '#A86612',
          rasengan: '#1E6888',
          cyan: '#2A7F9D',
          leaf: '#2F4F38',
        },
      },
      fontFamily: {
        calligraphy: ['"Yuji Boku"', 'serif', 'cursive'],
        serif: ['"Shippori Mincho"', 'Georgia', 'serif'],
        cinzel: ['"Cinzel"', 'serif'],
        mono: ['"JetBrains Mono"', 'Fira Code', 'monospace'],
        sans: ['"Shippori Mincho"', 'Georgia', 'serif'],
      },
      boxShadow: {
        'scroll': '0 20px 45px -10px rgba(58, 30, 10, 0.35), 0 0 0 1px rgba(139, 86, 40, 0.25)',
        'scroll-deep': '0 25px 60px -12px rgba(40, 20, 6, 0.45), 0 8px 24px rgba(40, 20, 6, 0.2)',
        'plaque': '0 8px 18px -4px rgba(58, 30, 10, 0.3), inset 0 1px 1px rgba(255, 255, 255, 0.2), inset 0 -2px 4px rgba(0, 0, 0, 0.4)',
        'hanko': '0 4px 12px rgba(185, 46, 21, 0.35)',
      },
      animation: {
        'float-slow': 'float 8s ease-in-out infinite',
        'sway-leaf': 'swayLeaf 6s ease-in-out infinite',
        'mist-drift': 'mistDrift 25s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        swayLeaf: {
          '0%, 100%': { transform: 'rotate(-5deg) translateY(0)' },
          '50%': { transform: 'rotate(6deg) translateY(-6px)' },
        },
        mistDrift: {
          '0%, 100%': { transform: 'translateX(0%)' },
          '50%': { transform: 'translateX(4%)' },
        },
      },
    },
  },
  plugins: [],
}
