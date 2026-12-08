import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/daisyui/dist/**/*.js"
  ],
  
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        myblue: "#2260FF",
        mylightblue: "#CAD6FF",
        myblue_dark: "#1a4fd6",
        mysuccess: "#22c55e",
        mydanger: "#ef4444",
        mygray: "#f4f6fb",
      },
    },
  },
  plugins: [require("daisyui")],
} satisfies Config;
