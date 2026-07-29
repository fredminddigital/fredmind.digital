/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0d2a1d',
        evergreen: '#102c1f',
        mint: '#16a47a',
        paper: '#f7f8f2',
        mist: '#edf2e8',
        line: '#d7ded4',
        copy: '#546356',
        rust: '#c85b27'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Georgia', 'Cambria', 'Times New Roman', 'serif']
      },
      boxShadow: {
        soft: '0 18px 50px rgba(13, 42, 29, 0.08)'
      }
    }
  },
  plugins: []
}
