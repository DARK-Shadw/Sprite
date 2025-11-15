/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'retro': {
          'dark': '#0f380f',
          'medium': '#306230',
          'light': '#8bac0f',
          'bright': '#9bbc0f',
          'cream': '#e0f8cf',
          'black': '#0f0f0f',
          'gray': '#1a1a1a',
          'border': '#2a2a2a',
        },
        'crt': {
          'black': '#0a0a0a',
          'green': '#33ff33',
          'amber': '#ffb000',
          'blue': '#3366ff',
        }
      },
      fontFamily: {
        'pixel': ['"Press Start 2P"', 'monospace'],
        'retro': ['"VT323"', 'monospace'],
      },
      animation: {
        'pixel-pop': 'pixelPop 0.15s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        'scanline': 'scanline 8s linear infinite',
        'crt-flicker': 'crtFlicker 0.15s infinite',
        'button-press': 'buttonPress 0.1s ease-out',
      },
      keyframes: {
        pixelPop: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.2)' },
          '100%': { transform: 'scale(1)' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        crtFlicker: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.98' },
        },
        buttonPress: {
          '0%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(2px)' },
          '100%': { transform: 'translateY(0px)' },
        },
      },
    },
  },
  plugins: [],
}
