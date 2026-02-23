/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#05070C",
          900: "#070A12",
          800: "#0B1020"
        },
        pearl: {
          50: "#F6F7FB",
          100: "#EDEFF8"
        },
        gold: {
          400: "#FF4D5A",
          500: "#E63946"
        }
      }
    }
  },
  plugins: []
};
