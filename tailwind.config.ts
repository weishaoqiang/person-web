import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#020617",
        panel: "#07111f",
      },
      boxShadow: {
        glow: "0 0 40px rgba(59,130,246,.18)",
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(59,130,246,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(59,130,246,.07) 1px,transparent 1px)",
      },
    },
  },
  plugins: [],
};

export default config;
