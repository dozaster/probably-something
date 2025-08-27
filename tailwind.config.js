/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0B0B0C",
        paper: "#F2F2F3",
        line: "#1A1A1C",
        accent: "#B7FF4D",
        ice: "#53E2FF"
      }
    },
  },
  plugins: [],
};
