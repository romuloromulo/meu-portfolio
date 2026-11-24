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
        "cool-black-100": "#b0b0ce",
        "cool-black-200": "#9191bb",
        "cool-black-300": "#7171a8",
        "cool-black-400": "#57578e",
        "cool-black-500": "#44446e",
        "cool-black-600": "#31314f",
        "cool-black-700": "#1d1d2f",
        "cool-black-800": "#10101a",
        "dim-gray-100": "#d0d0e2",
        "dim-gray": "#efeff5",
        background: {
          DEFAULT: "#0b0b0f",
          card: "#12121a",
          elevated: "#181824",
        },
        brand: {
          50: "#eef2ff",
          100: "#e0e7ff",
          400: "#818cf8",
          500: "#6366f1",
          600: "#4f46e5",
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Roboto"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
    },
  },
  plugins: [],
};
