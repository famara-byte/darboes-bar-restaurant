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
      keyframes: {
        kenburns: { "0%": { transform: "scale(1.06) translate3d(-1.2%, 0.6%, 0)" }, "100%": { transform: "scale(1.2) translate3d(1.4%, -1%, 0)" } },
        ember: { "0%": { transform: "translate3d(0, 0, 0) scale(.6)", opacity: "0" }, "12%": { opacity: ".9" }, "100%": { transform: "translate3d(var(--ex, 30px), -78vh, 0) scale(.15)", opacity: "0" } },
        grain: { "0%,100%": { transform: "translate3d(0,0,0)" }, "20%": { transform: "translate3d(-4%, 3%, 0)" }, "40%": { transform: "translate3d(3%, -4%, 0)" }, "60%": { transform: "translate3d(-3%, -2%, 0)" }, "80%": { transform: "translate3d(4%, 4%, 0)" } },
        drift: { "0%,100%": { transform: "translate3d(-6%, 0, 0) scale(1)", opacity: ".55" }, "50%": { transform: "translate3d(8%, -4%, 0) scale(1.15)", opacity: ".9" } },
        eq: { "0%,100%": { transform: "scaleY(.3)" }, "50%": { transform: "scaleY(1)" } },
      },
      animation: {
        kenburns: "kenburns 26s ease-in-out infinite alternate",
        ember: "ember var(--ed, 9s) ease-out var(--edelay, 0s) infinite",
        grain: "grain 1.1s steps(1) infinite",
        drift: "drift 14s ease-in-out infinite",
        eq: "eq 1s ease-in-out infinite",
      },
      backgroundImage: {
        "hero-glow": "radial-gradient(ellipse at 75% 55%, rgba(217,119,6,.22), transparent 55%)",
      },
    },
  },
  plugins: [],
};
