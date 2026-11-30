import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/sections/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#171827',
          muted: '#2E3048',
          light: '#535674',
          faint: '#8588A3',
        },
        paper: {
          DEFAULT: '#F4F0E8',
          light: '#FAF7F2',
          card: '#FFFFFF',
          dark: '#EBE5D8',
        },
        comic: {
          yellow: '#FFDA79',
          'yellow-light': '#FFF0BC',
          coral: '#FF7185',
          'coral-light': '#FFB0BD',
          violet: '#8D8BFF',
          'violet-light': '#C5C4FF',
          cyan: '#56CCF2',
          mint: '#6FCF97',
        },
      },
      boxShadow: {
        'comic-sm': '2px 2px 0px #171827',
        comic: '4px 4px 0px #171827',
        'comic-md': '6px 6px 0px #171827',
        'comic-lg': '8px 8px 0px #171827',
        'comic-coral': '4px 4px 0px #FF7185',
        'comic-yellow': '4px 4px 0px #FFDA79',
        'comic-violet': '4px 4px 0px #8D8BFF',
        'comic-hover': '6px 6px 0px #171827',
      },
      borderWidth: {
        '3': '3px',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['var(--font-space-grotesk)', 'sans-serif'],
        comic: ['var(--font-comic)', 'Impact', 'sans-serif'],
      },
      backgroundImage: {
        'halftone': 'radial-gradient(circle, #171827 1px, transparent 1px)',
        'speed-lines': 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(23, 24, 39, 0.04) 10px, rgba(23, 24, 39, 0.04) 20px)',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'float-reverse': 'float-reverse 7s ease-in-out infinite',
        'tilt-subtle': 'tilt 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'float-reverse': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(8px)' },
        },
        tilt: {
          '0%, 100%': { transform: 'rotate(-1deg)' },
          '50%': { transform: 'rotate(1.5deg)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
