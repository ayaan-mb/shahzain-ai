import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: { brand: { yellow: "#FFC629", softBlack: "#111111", frost: "#F9FAFB" } },
      boxShadow: { glow: "0 0 32px rgba(255,198,41,0.5)" },
      backgroundImage: { mesh: "radial-gradient(circle at 20% 20%, rgba(255,198,41,.25), transparent 40%), radial-gradient(circle at 80% 40%, rgba(255,255,255,.25), transparent 45%)" }
    }
  },
  plugins: []
};
export default config;
