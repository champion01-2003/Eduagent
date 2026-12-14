
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        ink: "var(--ink)",
        brass: "var(--brass)",
        paper: "var(--paper)",
        surface: "var(--surface)",
        "surface-soft": "var(--surface-soft)",
        text: "var(--text)",
        muted: "var(--muted)",
      },
      boxShadow: {
        card: "var(--shadow)",
      },
      borderRadius: {
        theme: "var(--radius)",
      },
      fontFamily: {
        sans: ["DM Sans", "sans-serif"],
        heading: ["Manrope", "sans-serif"],
      },
    },
  },
  plugins: [],
};
