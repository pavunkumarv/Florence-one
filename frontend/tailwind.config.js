/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          950: '#06231a',
          900: '#0b3d2e', // Primary Dark Green from Image 1 & 2
          800: '#114f3c',
          700: '#16644d',
          600: '#1c7a5e',
          500: '#239371',
          100: '#e5f3ed',
          50: '#f0f9f5',
        },
        cream: {
          50: '#fdfbf7',
          100: '#fff8ef', // Primary Warm Cream from Image 1 & 2
          200: '#fbf0e0',
          300: '#f5e4cc',
          400: '#ebd3b0',
        },
        cardbg: '#ffffff',
        bordercream: '#f0e6d8',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 2px 10px rgba(11, 61, 46, 0.04)',
        'card': '0 1px 3px rgba(11, 61, 46, 0.05), 0 1px 2px rgba(11, 61, 46, 0.03)',
      }
    },
  },
  plugins: [],
}
