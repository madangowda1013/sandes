/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#12304A",
          dark: "#0C2134",
          light: "#1C4568",
        },
        aqua: {
          DEFAULT: "#00A6B2",
          dark: "#00858F",
          light: "#E6F7F9",
        },
        surface: "#F4F8FB",
      },
      fontFamily: {
        sans: ["Inter", "Manrope", "system-ui", "sans-serif"],
        display: ["Manrope", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 3px rgba(18, 48, 74, 0.06), 0 8px 24px rgba(18, 48, 74, 0.04)",
        "card-hover": "0 4px 12px rgba(18, 48, 74, 0.08), 0 16px 32px rgba(0, 166, 178, 0.08)",
      },
    },
  },
  plugins: [],
};
