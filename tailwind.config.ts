import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50:  "#e8eef7",
          100: "#c5d4e8",
          200: "#9eb7d7",
          300: "#7799c5",
          400: "#5782b9",
          500: "#3a6bac",
          600: "#2d5a9a",
          700: "#1e4482",
          800: "#0d2d6a",
          900: "#0a1628",
          950: "#060e1a",
        },
        gold: {
          50:  "#fdf8ec",
          100: "#f9edcb",
          200: "#f3d98f",
          300: "#ecc24a",
          400: "#e6b02a",
          500: "#c9a84c",
          600: "#b8921a",
          700: "#9a7614",
          800: "#7c5e12",
          900: "#5a4410",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-playfair)", "Georgia", "serif"],
      },
      backgroundImage: {
        "hero-gradient": "linear-gradient(135deg, #060e1a 0%, #0a1628 40%, #0d2137 70%, #1a3a5c 100%)",
        "gold-gradient": "linear-gradient(135deg, #c9a84c 0%, #e6c86e 50%, #c9a84c 100%)",
        "card-gradient": "linear-gradient(145deg, rgba(13,33,55,0.9) 0%, rgba(10,22,40,0.95) 100%)",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "slide-up": "slideUp 0.6s ease-out forwards",
        "slide-in-left": "slideInLeft 0.7s ease-out forwards",
        "slide-in-right": "slideInRight 0.7s ease-out forwards",
        "pulse-gold": "pulseGold 2s ease-in-out infinite",
        "float": "float 3s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        slideUp: {
          from: { opacity: "0", transform: "translateY(30px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        slideInLeft: {
          from: { opacity: "0", transform: "translateX(-40px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        slideInRight: {
          from: { opacity: "0", transform: "translateX(40px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        pulseGold: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(201,168,76,0.4)" },
          "50%": { boxShadow: "0 0 0 12px rgba(201,168,76,0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      boxShadow: {
        "gold": "0 4px 24px rgba(201,168,76,0.3)",
        "gold-lg": "0 8px 40px rgba(201,168,76,0.4)",
        "navy": "0 4px 24px rgba(10,22,40,0.5)",
        "card": "0 8px 32px rgba(0,0,0,0.3)",
      },
    },
  },
  plugins: [],
};

export default config;
