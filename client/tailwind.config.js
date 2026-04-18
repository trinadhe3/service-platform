/** @type {import('tailwindcss').Config} */
export default {
	content: ["./index.html", "./src/**/*.{js,jsx}"],
	theme: {
		extend: {
			colors: {
				brand: {
					50: "#f8f7f1",
					100: "#ece8d8",
					200: "#d8ceae",
					300: "#c3b381",
					400: "#ae9758",
					500: "#8f793f",
					600: "#6f5f31",
					700: "#504424",
					800: "#312a17",
					900: "#19160d",
				},
			},
			boxShadow: {
				panel: "0 14px 35px rgba(25, 22, 13, 0.15)",
			},
		},
	},
	plugins: [],
};
