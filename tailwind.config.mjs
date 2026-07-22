/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0284c7', // Primary Water Blue
          600: '#0369a1',
          700: '#075985',
          800: '#0c4a6e',
          900: '#0a192f', // Deep Navy
          950: '#060d1a',
        },
        accent: {
          50: '#ecfeff',
          500: '#06b6d4', // Cyan Flow
          600: '#0891b2',
        },
        emergency: {
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow': '0 0 25px -5px rgba(2, 132, 199, 0.3)',
        'glow-lg': '0 0 40px -10px rgba(2, 132, 199, 0.4)',
      }
    },
  },
  plugins: [],
}
