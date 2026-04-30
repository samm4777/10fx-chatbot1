/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "neon-teal": "#00f5d4",
        "neon-blue": "#00b4d8",
        "dark-bg": "#0a0a0f",
        "dark-card": "#0f0f1a",
        "dark-glass": "rgba(15, 15, 26, 0.7)",
      },
      ticker: {
  from: { transform: "translateX(0)" },
  to: { transform: "translateX(-50%)" },
},
      fontFamily: {
        display: ["'Orbitron'", "sans-serif"],
        body: ["'Rajdhani'", "sans-serif"],
        mono: ["'Share Tech Mono'", "monospace"],
      },
      animation: {
        "pulse-teal": "pulse-teal 2s ease-in-out infinite",
        "slide-up": "slide-up 0.4s ease-out",
        "fade-in": "fade-in 0.3s ease-out",
        shimmer: "shimmer 1.5s infinite",
      },
      keyframes: {
        "pulse-teal": {
          "0%, 100%": { boxShadow: "0 0 5px #00f5d4, 0 0 20px rgba(0,245,212,0.2)" },
          "50%": { boxShadow: "0 0 20px #00f5d4, 0 0 40px rgba(0,245,212,0.4)" },
        },
        "slide-up": {
          from: { opacity: 0, transform: "translateY(10px)" },
          to: { opacity: 1, transform: "translateY(0)" },
        },
        "fade-in": {
          from: { opacity: 0 },
          to: { opacity: 1 },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};
