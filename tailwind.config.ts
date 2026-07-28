import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#12233f",
        navyDeep: "#0a1626",
        maroon: "#9c2b3d",
        maroonDark: "#7a1f2e",
        gold: "#b8924f",
        ivory: "#faf7ef",
        ivoryWarm: "#f2ead8",
        ink: "#1c2430",
        inkSoft: "#5b6373",
        border: "#e4dcc8",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        body: ["var(--font-inter)", "-apple-system", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
