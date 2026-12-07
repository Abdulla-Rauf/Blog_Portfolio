/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        black: '#1D1D1B',
        notebook: {
          paper: '#F3EFE6',
          paperDeep: '#EAE3D5',
          putty: '#DDD6C7',
          ink: '#1D1D1B',
          muted: '#6E6A61',
          pink: '#F27BA5',
          yellow: '#F6B81D',
          red: '#EE4B22',
          blue: '#1885D8',
          green: '#2E9E5B',
        },
        obsidian: {
          950: '#F3EFE6',
          900: '#EAE3D5',
          850: '#1D1D1B',
          800: '#2C2C29',
          700: '#4A4944',
        },
        offwhite: {
          50: '#1D1D1B',
          100: '#2C2C29',
          200: '#4A4944',
          300: '#6E6A61',
          400: '#8E897E',
        },
        volt: {
          DEFAULT: '#F6B81D',
          hover: '#EE4B22',
          dim: 'rgba(246, 184, 29, 0.2)',
          glow: 'rgba(242, 123, 165, 0.35)',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          card: '#EAE3D5',
          hover: '#E2DAC9',
          border: 'rgba(29, 29, 27, 0.2)',
        },
      },
      fontFamily: {
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        condensed: ['"Oswald"', '"Space Grotesk"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      animation: {
        'marquee': 'marquee 30s linear infinite',
        'float-slow': 'float-slow 4.6s ease-in-out infinite',
        'float-tilt': 'float-tilt 5.5s ease-in-out infinite',
        'wiggle-slow': 'wiggle-slow 3.5s ease-in-out infinite',
        'spin-slow': 'spin 16s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'float-tilt': {
          '0%, 100%': { transform: 'translateY(0px) rotate(-2deg)' },
          '50%': { transform: 'translateY(-7px) rotate(3deg)' },
        },
        'wiggle-slow': {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
      },
    },
  },
  plugins: [],
};
