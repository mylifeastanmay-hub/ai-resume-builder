/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#FBFAF8',
        surface: '#FFFFFF',
        hairline: '#E7E4DE',
        ink: {
          DEFAULT: '#14151A',
          body: '#44474F',
          muted: '#8A8E99',
        },
        accent: {
          DEFAULT: '#2F5BFF',
          tint: '#E5EBFF',
        },
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"Spline Sans Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        eyebrow: '0.18em',
        heading: '-0.02em',
      },
    },
  },
  plugins: [],
};
