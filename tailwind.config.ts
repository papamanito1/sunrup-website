import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#f2f8f4',
          100: '#e0ede3',
          200: '#c3dbc9',
          300: '#97c1a2',
          400: '#66a177',
          500: '#448558',
          600: '#336b45',
          700: '#2a5639',
          800: '#23452f',
          900: '#1d3928',
          950: '#0f2016',
        },
        charcoal: {
          50: '#f6f6f8',
          100: '#ededf1',
          200: '#d7d7e0',
          300: '#b4b4c4',
          400: '#8c8ca3',
          500: '#6e6e88',
          600: '#595970',
          700: '#49495b',
          800: '#3f3f4d',
          900: '#2d2d38',
          950: '#1c1c25',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
