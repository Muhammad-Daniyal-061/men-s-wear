/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // ✅ adjust paths for your project
  ],
  theme: {
    extend: {}, // optional — customize colors, spacing, etc.
  },
  plugins: [
    require('tailwind-scrollbar-hide'), // ✅ this line goes here
  ],
};
