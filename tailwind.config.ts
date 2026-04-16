// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0047AB",       // プライマリカラー（コーポレートブルー）
        "primary-dark": "#003580",
        "primary-light": "#e0eeff",
      },
    },
  },
  plugins: [],
};

export default config;