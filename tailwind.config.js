/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        ink: {
          900: "#18181B",
          600: "#52525B",
          400: "#A1A1AA",
          300: "#D4D4D8",
          200: "#E4E4E7",
          100: "#F4F4F5",
          50: "#FAFAFA",
        },
        brand: {
          100: "#F6F1FF",
          200: "#EEE3FF",
          300: "#DCC8FF",
          400: "#B794FF",
          500: "#8B4DFF",
          600: "#6A1BF0",
          700: "#5300D6",
          800: "#4800B8",
          900: "#2E0078",
        },
        info: { 50: "#EFF6FF", 600: "#2563EB" },
        success: { 50: "#F0FDF4", 700: "#15803D" },
        warning: { 50: "#FFFBEB", 600: "#D97706" },
        danger: { 50: "#FEF2F2", 600: "#DC2626" },
      },
      borderRadius: {
        sm: "6px",
        md: "8px",
        lg: "12px",
      },
      fontSize: {
        display: ["32px", { lineHeight: "40px", letterSpacing: "-0.5px", fontWeight: "600" }],
        h1: ["24px", { lineHeight: "32px", letterSpacing: "-0.3px", fontWeight: "600" }],
        h2: ["20px", { lineHeight: "28px", letterSpacing: "-0.2px", fontWeight: "600" }],
        h3: ["16px", { lineHeight: "24px", fontWeight: "600" }],
        body: ["14px", { lineHeight: "20px" }],
        small: ["12px", { lineHeight: "16px" }],
      },
    },
  },
  plugins: [],
};
