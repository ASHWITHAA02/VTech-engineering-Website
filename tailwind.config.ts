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
        industrial: {
          dark: "#101719",
          slate: "#152023",
          teal: "#193B3A",
          tealHover: "#234F4E",
          card: "rgba(25, 59, 58, 0.45)",
          cardBorder: "rgba(54, 213, 208, 0.2)",
          cardBorderHover: "rgba(54, 213, 208, 0.55)",
          silver: "#B9C5C5",
          silverLight: "#DCE3E3",
          silverDark: "#6A7B7B",
          cyan: "#36D5D0",
          cyanGlow: "rgba(54, 213, 208, 0.4)",
          softMint: "#A5E8D5",
          white: "#F5F7F6",
        },
      },
      fontFamily: {
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "'Segoe UI'", "Roboto", "sans-serif"],
        mono: ["'JetBrains Mono'", "Consolas", "'Courier New'", "monospace"],
      },
      boxShadow: {
        "cyan-glow": "0 0 25px rgba(54, 213, 208, 0.35)",
        "cyan-glow-lg": "0 0 45px rgba(54, 213, 208, 0.45)",
        "metallic": "0 8px 32px 0 rgba(0, 0, 0, 0.45)",
        "glass": "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
      },
      backgroundImage: {
        "industrial-radial": "radial-gradient(circle at 50% 30%, rgba(25, 59, 58, 0.7) 0%, #101719 75%)",
        "cyan-gradient": "linear-gradient(135deg, #36D5D0 0%, #193B3A 100%)",
        "metallic-gradient": "linear-gradient(180deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.02) 100%)",
        "grid-pattern": "linear-gradient(to right, rgba(54, 213, 208, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(54, 213, 208, 0.05) 1px, transparent 1px)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 6s ease-in-out infinite",
        "float-reverse": "floatReverse 7s ease-in-out infinite",
        "glow": "glow 3s ease-in-out infinite alternate",
        "scanline": "scanline 8s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        floatReverse: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(12px)" },
        },
        glow: {
          "0%": { opacity: "0.4", filter: "drop-shadow(0 0 8px rgba(54,213,208,0.3))" },
          "100%": { opacity: "0.9", filter: "drop-shadow(0 0 20px rgba(54,213,208,0.7))" },
        },
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(1000%)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
