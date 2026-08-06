/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "15px",
    },
    screens: {
      sm: "640px",
      md: "768px",
      lg: "960px",
      xl: "1200px",
    },
    fontFamily: {
      primary: "var(--font-cinzel)",
      secondary: "var(--font-montserrat)",
    },
    extend: {
      colors: {
        primary: "#050505",
        secondary: "#151515",
        accent: {
          DEFAULT: "#D4AF37",
          hover: "#C5A028",
        },
        silver: "#C0C0C0",
        charcoal: "#36454F",
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      backgroundImage: {
        "luxury-gradient": "linear-gradient(145deg, #0a0a0a 0%, #151515 100%)",
        "metallic-sheen":
          "linear-gradient(90deg, transparent 0%, rgba(212, 175, 55, 0.1) 50%, transparent 100%)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

