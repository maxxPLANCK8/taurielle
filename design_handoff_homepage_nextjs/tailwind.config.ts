import type { Config } from "tailwindcss";

/**
 * Taurielle design tokens.
 * Source of truth — every color/letter-spacing in the design comes from here.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        onyx: {
          DEFAULT: "#1A1A1A",
          soft: "#221F1C",
          deep: "#121110",
        },
        ivory: {
          DEFAULT: "#F5F0E8",
          dim: "#E8E0D2",
        },
        gold: {
          DEFAULT: "#C9A96E",
          soft: "#B8985F",
        },
        forest: "#3B4A3F",
        taupe: "#8C7B6B",
        plum: "#5C3D4E",
        rose: "#C4907A",
        smoke: "#4A5F72",
        clay: "#8B5E3C",
      },
      borderColor: {
        line: "rgba(201, 169, 110, 0.28)",
        "line-soft": "rgba(245, 240, 232, 0.10)",
      },
      fontFamily: {
        // Wired up via next/font in app/layout.tsx — these CSS vars are set there
        serif: ["var(--font-serif)", "Times New Roman", "serif"],
        sans: ["var(--font-sans)", "Helvetica Neue", "Arial", "sans-serif"],
      },
      letterSpacing: {
        label: "0.28em",
        eyebrow: "0.32em",
        wordmark: "0.42em",
        chip: "0.24em",
      },
      maxWidth: {
        "14ch": "14ch",
      },
    },
  },
  plugins: [],
};

export default config;
