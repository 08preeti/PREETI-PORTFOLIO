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
        brand: {
          50: '#EEF2FF',
          100: '#DCE3FF',
          200: '#C0CEFE',
          300: '#99B1FE',
          400: '#738FFE',
          500: '#536DFE',
          600: '#3D55DF',
          700: '#2A3DC0',
          800: '#1D2CA0',
          900: '#152080',
        },
        ink: {
          DEFAULT: '#111827',
          muted: '#6B7280',
          light: '#9CA3AF',
          faint: '#D1D5DB',
        },
        paper: {
          DEFAULT: '#F7F8FA',
          light: '#FFFFFF',
          card: '#FFFFFF',
          dark: '#E5E7EB',
        },
        comic: {
          yellow: '#536DFE',
          'yellow-light': '#DCE3FF',
          coral: '#EC4899',
          'coral-light': '#FCE7F3',
          violet: '#8B5CF6',
          'violet-light': '#EDE9FE',
          cyan: '#06B6D4',
          mint: '#10B981',
        },
      },
      boxShadow: {
        'soft-xs': '0 1px 2px 0 rgba(0, 0, 0, 0.04)',
        'soft-sm': '0 1px 3px 0 rgba(0, 0, 0, 0.06), 0 1px 2px -1px rgba(0, 0, 0, 0.04)',
        soft: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -2px rgba(0, 0, 0, 0.03)',
        'soft-md': '0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -4px rgba(0, 0, 0, 0.03)',
        'soft-lg': '0 20px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.03)',
        'soft-xl': '0 25px 50px -12px rgba(0, 0, 0, 0.08)',
        'comic-sm': '0 2px 6px rgba(0, 0, 0, 0.04)',
        comic: '0 4px 12px rgba(0, 0, 0, 0.05)',
        'comic-md': '0 10px 20px rgba(0, 0, 0, 0.06)',
        'comic-lg': '0 20px 30px rgba(0, 0, 0, 0.08)',
        'comic-coral': '0 10px 25px -5px rgba(236, 72, 153, 0.25)',
        'comic-yellow': '0 10px 25px -5px rgba(83, 109, 254, 0.25)',
        'comic-violet': '0 10px 25px -5px rgba(139, 92, 246, 0.25)',
        'comic-hover': '0 12px 28px -5px rgba(0, 0, 0, 0.1)',
      },
      borderWidth: {
        '3': '3px',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['var(--font-heading)', 'system-ui', 'sans-serif'],
        display: ['var(--font-heading)', 'system-ui', 'sans-serif'],
        comic: ['var(--font-heading)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
