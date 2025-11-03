/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brandBlue: "#016FC0",
        brandDark: "#1E293B",
        brandRed: "#FF0100",
        lightGray: "#7C7E83",
      },
      fontFamily: {
        sans: ["Figtree"],
      },
    },
  },
  plugins: [],
};
