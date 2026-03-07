/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)'
      },
      colors: {
        background: '#050505', // Near black
        foreground: '#E5E5E5', // Soft white
        card: {
          DEFAULT: '#0A0A0A',
          foreground: '#E5E5E5'
        },
        popover: {
          DEFAULT: '#0A0A0A',
          foreground: '#E5E5E5'
        },
        primary: {
          DEFAULT: '#FFFFFF',
          foreground: '#000000'
        },
        secondary: {
          DEFAULT: '#1F1F1F',
          foreground: '#E5E5E5'
        },
        muted: {
          DEFAULT: '#1A1A1A',
          foreground: '#888888'
        },
        accent: {
          DEFAULT: '#262626',
          foreground: '#FFFFFF'
        },
        destructive: {
          DEFAULT: '#7f1d1d',
          foreground: '#FFFFFF'
        },
        border: '#262626',
        input: '#262626',
        ring: '#555555',
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slow-reveal": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        }
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in-up": "fade-in-up 1s ease-out forwards",
        "slow-reveal": "slow-reveal 2s ease-out forwards",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
