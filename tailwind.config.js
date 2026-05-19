/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        tealDeep: "#0F3D4C",
        amberWarm: "#E1A15B",
        softWhite: "#F5F3EF",
      },
      fontFamily: {
        display: ["Cormorant Garamond", "Georgia", "serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        amber: "0 0 38px rgba(225, 161, 91, 0.34)",
        teal: "0 30px 90px rgba(15, 61, 76, 0.55)",
      },
      backgroundImage: {
        grain:
          "radial-gradient(circle at 1px 1px, rgba(245, 243, 239, 0.12) 1px, transparent 0)",
      },
    },
  },
  plugins: [],
};
