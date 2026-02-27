import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "var(--background)",
                foreground: "var(--foreground)",
                industrial: {
                    950: "#020617",
                    900: "#0f172a",
                    800: "#1e293b",
                    700: "#334155",
                },
                neon: {
                    blue: "#00f2ff",
                    green: "#00ff9d",
                    orange: "#ffae00",
                    red: "#ff0055",
                }
            },
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
                "gradient-conic":
                    "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
            },
            boxShadow: {
                "neon-blue": "0 0 10px rgba(0, 242, 255, 0.5)",
                "neon-green": "0 0 10px rgba(0, 255, 157, 0.5)",
            }
        },
    },
    plugins: [],
};
export default config;
