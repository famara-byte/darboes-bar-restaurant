/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#0D0B0A",
        charcoal: "#171412",
        gold: "#F59E0B",
        ember: "#D97706",
        sand: "#F5EFE6",
        muted: "#A69B8D",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "Arial", "sans-serif"],
      },
      backgroundImage: {
        "hero-glow": "radial-gradient(ellipse at 75% 55%, rgba(217,119,6,.22), transparent 55%)",
      },
    },
  },
  plugins: [],
};
