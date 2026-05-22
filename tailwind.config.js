/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#8B6B4A",
        secondary: "#D4B896",
        accent: "#C58B4A",
        surface: "#D4B896",
      },
      fontFamily: {
        heading: ["Cormorant Garamond", "sans-serif"],
        body: ["Nunito Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
};
