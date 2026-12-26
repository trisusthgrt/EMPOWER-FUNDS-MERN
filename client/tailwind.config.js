/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0F3D3E",
          hover: "#165557",
          deep: "#0A292A",
          soft: "#E9F1F0",
          muted: "#2B6162",
        },
        accent: {
          DEFAULT: "#D4653E",
          hover: "#BC5430",
          soft: "#FDF1EC",
        },
        canvas: "#F6F5F0",
        surface: "#FFFFFF",
        ink: {
          DEFAULT: "#14211E",
          secondary: "#4B5C57",
          muted: "#778782",
        },
        line: {
          DEFAULT: "#E4E1D8",
          strong: "#CFCBC0",
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "system-ui", "-apple-system", "sans-serif"],
        display: ['"Fraunces"', "Georgia", "serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(15, 61, 62, 0.04), 0 4px 16px rgba(15, 61, 62, 0.04)",
        "card-hover": "0 8px 28px rgba(15, 61, 62, 0.09), 0 2px 6px rgba(15, 61, 62, 0.04)",
        elevated: "0 16px 48px rgba(15, 61, 62, 0.12)",
      },
    },
  },
  plugins: [],
};
