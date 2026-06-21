/** @type {import('tailwindcss').Config} */
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        atlas: {
          ink: "#0e0f12",
          surface: "#16181d",
          panel: "#1c1f26",
          line: "#2a2e36",
          dim: "#7a8190",
          text: "#e8ecf3",
          accent: "#5ab1ff",
          foundation: "#7fd1a8",
          capability: "#f5c66a",
          credential: "#c08af0",
          career: "#ff8b6b"
        }
      },
      fontFamily: {
        sans: ['"Inter"', "system-ui", "-apple-system", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"]
      }
    }
  },
  plugins: []
};
