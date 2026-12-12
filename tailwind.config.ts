import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", lg: "2rem" },
      screens: { "2xl": "1280px" },
    },
    extend: {
      colors: {
        navy: {
          DEFAULT: "hsl(var(--color-navy) / <alpha-value>)",
          950: "hsl(var(--color-navy-950) / <alpha-value>)",
        },
        brand: {
          deep: "hsl(var(--color-brand-deep) / <alpha-value>)",
          blue: "hsl(var(--color-brand-blue) / <alpha-value>)",
          cyan: "hsl(var(--color-brand-cyan) / <alpha-value>)",
          violet: "hsl(var(--color-brand-violet) / <alpha-value>)",
        },
        ink: {
          DEFAULT: "hsl(var(--color-ink) / <alpha-value>)",
          muted: "hsl(var(--color-ink-muted) / <alpha-value>)",
        },
        slate: { 50: "hsl(var(--color-surface) / <alpha-value>)" },
      },
      fontFamily: {
        heading: ["var(--font-heading)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "var(--shadow-card)",
        "card-hover": "var(--shadow-card-hover)",
        glow: "var(--shadow-glow)",
      },
      backgroundImage: {
        "brand-gradient": "var(--gradient-brand)",
      },
      borderRadius: { card: "var(--radius-card)" },
      transitionDuration: { motion: "var(--motion-duration)" },
      transitionTimingFunction: { motion: "var(--motion-easing)" },
      maxWidth: { container: "var(--container-width)" },
    },
  },
  plugins: [],
};
export default config;
