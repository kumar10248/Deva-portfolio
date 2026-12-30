import type { Config } from "tailwindcss";

const token = (name: string) => `rgb(var(--color-${name}) / <alpha-value>)`;

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}", "./mdx-components.tsx"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      // Values live in src/app/globals.css.
      colors: {
        background: token("background"),
        surface: token("surface"),
        foreground: token("foreground"),
        muted: token("muted"),
        border: token("border"),
        accent: token("accent"),
        "accent-foreground": token("accent-foreground"),
        danger: token("danger"),
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
