import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        haveli: {
          DEFAULT: "#F7F4EE",
          light: "#FDFCF9",
          dark: "#EDE7DC",
        },
        indigo: {
          DEFAULT: "#141E28",
          light: "#1F2E3D",
          dark: "#0D141C",
        },
        gold: {
          DEFAULT: "#C59B27",
          light: "#E5B869",
          dark: "#784E00",
          deep: "#6B4400",
        },
        terracotta: {
          DEFAULT: "#9E4327",
          light: "#B85434",
          dark: "#7A301A",
        },
        marble: {
          DEFAULT: "#FFFFFF",
          pure: "#FFFFFF",
          translucent: "rgba(255, 255, 255, 0.92)",
        },
        jali: {
          DEFAULT: "#E5E0D5",
          light: "#F0ECE4",
          dark: "#D5CEBF",
        },
        sage: {
          DEFAULT: "#2B473A",
          light: "#3D5A4C",
          dark: "#1E3329",
        },
        crimson: {
          DEFAULT: "#8E2829",
          light: "#A73435",
          dark: "#701D1E",
        },
        charcoal: {
          DEFAULT: "#38434F",
          light: "#4D5B6A",
          dark: "#202831",
        },
      },
      fontFamily: {
        serif: ["'Cormorant Garamond'", "Georgia", "serif"],
        sans: ["'Plus Jakarta Sans'", "system-ui", "-apple-system", "sans-serif"],
      },
      boxShadow: {
        "palace-sm": "0 2px 8px -2px rgba(20, 30, 40, 0.05), 0 1px 4px -1px rgba(20, 30, 40, 0.03)",
        "palace-md": "0 8px 24px -4px rgba(20, 30, 40, 0.08), 0 4px 12px -2px rgba(20, 30, 40, 0.04)",
        "palace-lg": "0 16px 40px -8px rgba(20, 30, 40, 0.12), 0 8px 16px -4px rgba(20, 30, 40, 0.06)",
      },
      borderRadius: {
        palace: "4px",
        "palace-md": "8px",
        "palace-lg": "12px",
      },
    },
  },
  plugins: [],
};

export default config;
