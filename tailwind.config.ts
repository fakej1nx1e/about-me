import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        cyber: {
          black: "#000000",
          dark: "#0a0a0a",
          darker: "#050505",
          cyan: "#00f0ff",
          purple: "#8b5cf6",
          blue: "#3b82f6",
          electric: "#6366f1",
        },
      },
      fontFamily: {
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      backdropBlur: {
        glass: "var(--color-glass-blur)",
      },
      spacing: {
        fluid: "clamp(1rem, 5vw, 4rem)",
      },
      maxWidth: {
        readable: "65ch",
      },
    },
  },
  plugins: [],
};

export default config;
