/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        gray: {
          1: "#6C7278",
          2: "#F5F5F5",
          3: "#565656",
          4: "#f0f2f5",
        },
        blue: {
          1: "#2792E0",
          2: "#BBD4FF",
        },
        red: {
          1: "#D91B1B"
        }
      },
      backgroundImage: {
        "login-bg": "url('./assets/images/Pattern.png')",
      },
    },
  },
  plugins: [],
};
