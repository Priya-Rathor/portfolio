/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#0c1526",
        ink: "#e2e8f0",
        body: "#94a3b8",
        muted: "#64748b",
        accent: "#5eead4",
      },
    },
  },
  plugins: [],
};
