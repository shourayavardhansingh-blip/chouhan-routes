/**
 * Design Tokens for Chouhan Travels
 * Source: /docs/research/design-brief.md
 * Quiet Luxury, Royal Rajasthan & Golden Triangle Theme
 */

export const colors = {
  // Primary Palette
  haveli: {
    DEFAULT: "#F7F4EE", // Sandstone base canvas
    light: "#FDFCF9",
    dark: "#EDE7DC",
  },
  indigo: {
    DEFAULT: "#141E28", // Deep royal midnight ink
    light: "#1F2E3D",
    dark: "#0D141C",
  },
  gold: {
    DEFAULT: "#C59B27", // Thar dune antique brass
    light: "#D8B247",
    dark: "#A37D1A",
  },
  terracotta: {
    DEFAULT: "#C26749", // Jaipur Pink City earth
    light: "#D48065",
    dark: "#A45034",
  },
  marble: {
    DEFAULT: "#FFFFFF", // Udaipur pristine white
    pure: "#FFFFFF",
    translucent: "rgba(255, 255, 255, 0.92)",
  },
  jali: {
    DEFAULT: "#E5E0D5", // Subtle stone jali divider
    light: "#F0ECE4",
    dark: "#D5CEBF",
  },
  sage: {
    DEFAULT: "#3D5A4C", // Ranthambore wildlife deep sage
    light: "#4E7361",
    dark: "#2C4137",
  },
  crimson: {
    DEFAULT: "#8E2829", // Mughal palace saffron crimson
    light: "#A73435",
    dark: "#701D1E",
  },
  charcoal: {
    DEFAULT: "#5B6773", // Secondary muted slate
    light: "#768390",
    dark: "#444F59",
  },
} as const;

export const fonts = {
  serif: ["'Cormorant Garamond'", "Georgia", "serif"],
  sans: ["'Plus Jakarta Sans'", "system-ui", "-apple-system", "sans-serif"],
} as const;

export const shadows = {
  "palace-sm": "0 2px 8px -2px rgba(20, 30, 40, 0.05), 0 1px 4px -1px rgba(20, 30, 40, 0.03)",
  "palace-md": "0 8px 24px -4px rgba(20, 30, 40, 0.08), 0 4px 12px -2px rgba(20, 30, 40, 0.04)",
  "palace-lg": "0 16px 40px -8px rgba(20, 30, 40, 0.12), 0 8px 16px -4px rgba(20, 30, 40, 0.06)",
} as const;

export const motion = {
  easing: [0.16, 1, 0.3, 1], // The unhurried pace of royalty
  duration: {
    fast: 0.2,
    normal: 0.45,
    slow: 0.7,
  },
} as const;
