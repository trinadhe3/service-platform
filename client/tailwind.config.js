/** @type {import('tailwindcss').Config} */
export default {
	darkMode: ["class"],
	content: ["./index.html", "./src/**/*.{ts,tsx}"],
	theme: {
		extend: {
			colors: {
				border: "hsl(var(--border))",
				input: "hsl(var(--input))",
				ring: "hsl(var(--ring))",
				background: "hsl(var(--background))",
				foreground: "hsl(var(--foreground))",
				primary: {
					DEFAULT: "#6366f1",
					foreground: "#ffffff",
				},
				secondary: {
					DEFAULT: "#8b5cf6",
					foreground: "#ffffff",
				},
				accent: {
					DEFAULT: "#06b6d4",
					foreground: "#ffffff",
				},
				muted: {
					DEFAULT: "#f1f5f9",
					foreground: "#475569",
				},
				card: {
					DEFAULT: "hsl(var(--card))",
					foreground: "hsl(var(--card-foreground))",
				},
			},
			boxShadow: {
				soft: "0 10px 30px rgba(99, 102, 241, 0.14)",
			},
			borderRadius: {
				lg: "var(--radius)",
				md: "calc(var(--radius) - 2px)",
				sm: "calc(var(--radius) - 4px)",
			},
		},
	},
	plugins: [],
};
