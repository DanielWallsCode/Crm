import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17202A",
        mint: "#0F9F8D",
        coral: "#E76F51",
        cloud: "#F6F8FA"
      }
    }
  },
  plugins: []
};

export default config;
