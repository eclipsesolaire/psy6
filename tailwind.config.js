/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark-brown': '#504e4c',
        'light-beige': '#f8f5f0',
        'salmon': '#f0c8b8',
        'text-brown': '#8b6f47',
      },
    },
  },
  plugins: [],
}

