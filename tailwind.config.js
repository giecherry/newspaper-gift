/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        em: {
          red:      "#cc0000",
          blue:     "#0066cc",
          teal:     "#006699",
          black:    "#000000",
          text:     "#222222",
          muted:    "#666666",
          light:    "#999999",
          border:   "#dddddd",
          topbar:   "#f5f5f5",
          bg:       "#ffffff",
          sectionbg:"#f8f8f8",
        },
      },
      fontFamily: {
        sans:  ['"Helvetica Neue"', "Arial", "Helvetica", "sans-serif"],
        serif: ["Georgia", '"Times New Roman"', "serif"],
      },
      fontSize: {
        "2xs": ["0.625rem", { lineHeight: "1rem" }],
        xxs:   ["0.7rem",   { lineHeight: "1rem" }],
      },
    },
  },
  plugins: [],
};
