/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        darkBg: "#0F172A",
        darkCard: "#1E293B",

        primary: "#3B82F6",
        primaryHover: "#2563EB",
        secondary: "#22D3EE",

        lightText: "#F1F5F9",
        mutedText: "#94A3B8",
      },
    },
  },
  plugins: [],
}