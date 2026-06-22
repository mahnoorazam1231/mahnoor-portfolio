/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0D1117",
        panel: "#141A22",
        line: "#232B36",
        paper: "#E9EEF3",
        muted: "#8B96A3",
        amber: {
          DEFAULT: "#E3B341",
          soft: "#F2D38A",
        },
        mint: {
          DEFAULT: "#3FB68B",
          soft: "#8FE3C5",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      backgroundImage: {
        grain: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.04) 1px, transparent 0)",
      },
    },
  },
  plugins: [],
};
