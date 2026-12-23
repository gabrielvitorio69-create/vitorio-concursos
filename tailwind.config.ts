import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.ts", "./lib/**/*.ts"],
  theme: {
    extend: {
      colors: {
        // Paleta Vitorio Concursos: verde profundo, grafite, branco e dourado
        brand: {
          50: "#ecf8f1",
          100: "#d0eedc",
          200: "#a3dcbc",
          300: "#6cc497",
          400: "#3aa673",
          500: "#1f8a5a",
          600: "#156f48",
          700: "#11593b",
          800: "#0d4530",
          900: "#0a3424",
          950: "#05201a",
        },
        ink: {
          700: "#2a2f2d",
          800: "#1c201e",
          900: "#121514",
          950: "#0b0d0c",
        },
        gold: {
          300: "#f6dc8a",
          400: "#f0c75a",
          500: "#e2ad2c",
          600: "#c08d1a",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(10,52,36,.06), 0 8px 24px -12px rgba(10,52,36,.18)",
        glow: "0 0 0 1px rgba(240,199,90,.35), 0 12px 40px -12px rgba(240,199,90,.35)",
      },
    },
  },
  plugins: [],
};
export default config;
