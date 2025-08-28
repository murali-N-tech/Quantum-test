// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class", // allows dark mode via 'class'
  content: [
    "./index.html",
    "./pages/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        // --- Redesigned Quantum Palette ---
        "primary-dark": "#0A0A0A",
        "primary-light": "#cabfb5ff",
        "secondary-dark": "#1B2129",
        "secondary-light": "#FFFFFF",
        accent: "#00F0FF",
        "accent-dark": "#0099AA",
        "text-dark": "#E2E8F0",
        "text-light": "#1F2937",
        "muted-dark": "#718096",
        "muted-light": "#6B7280",
        "border-dark": "#000000",
        "border-light": "#E2E2E2",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        mono: ['"Fira Code"', "monospace"],
        display: ['"Exo 2"', "sans-serif"],
      },
      keyframes: {
        "pulse-glow": {
          "0%, 100%": {
            boxShadow: "0 0 10px #00F0FF, 0 0 20px #00F0FF",
          },
          "50%": {
            boxShadow: "0 0 20px #00F0FF, 0 0 40px #00F0FF",
          },
        },
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "scan-line": {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(200%)" },
        },
      },
      animation: {
        "pulse-glow": "pulse-glow 4s ease-in-out infinite",
        "fade-in-up": "fade-in-up 1s ease-out forwards",
        "scan-line": "scan-line 3s infinite linear",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
