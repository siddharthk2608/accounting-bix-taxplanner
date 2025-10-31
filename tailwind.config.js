/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Add custom font-family for 'Inter' (recommended for these apps)
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      // Define custom text size used in the component
      fontSize: {
        'xxs': '0.65rem',
      }
    },
  },
  plugins: [],
}
