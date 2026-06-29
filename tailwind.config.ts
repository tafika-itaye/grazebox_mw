import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        berry: { DEFAULT: "#534AB7", dark: "#3C3489", light: "#EEEDFE" },
        coral: { DEFAULT: "#D85A30", dark: "#993C1D", light: "#FAECE7" },
        amber: { DEFAULT: "#BA7517", light: "#FAEEDA" },
        cream: "#FBF8F2",
      },
      fontFamily: {
        serif: ["Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
export default config;
