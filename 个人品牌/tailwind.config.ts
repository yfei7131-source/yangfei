import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        industrial: {
          950: "#050914",
          900: "#07111f",
          800: "#0d1b2e",
          700: "#123251",
          600: "#185a8f",
          500: "#2279c9",
          400: "#38bdf8",
          300: "#7dd3fc"
        },
        steel: {
          900: "#111827",
          800: "#1f2937",
          700: "#334155",
          500: "#64748b",
          300: "#cbd5e1"
        },
        signal: {
          green: "#34d399",
          amber: "#f59e0b"
        }
      },
      boxShadow: {
        glow: "0 24px 60px rgba(14, 165, 233, 0.18)",
        card: "0 24px 70px rgba(15, 23, 42, 0.1)"
      },
      backgroundImage: {
        "radial-blue": "radial-gradient(circle at 20% 18%, rgba(56, 189, 248, 0.22), transparent 30%), radial-gradient(circle at 82% 8%, rgba(168, 85, 247, 0.16), transparent 24%), radial-gradient(circle at 50% 86%, rgba(125, 211, 252, 0.14), transparent 26%)"
      }
    }
  },
  plugins: []
};

export default config;
