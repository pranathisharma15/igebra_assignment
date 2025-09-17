/** @type {import('tailwindcss').Config} */
module.exports = {
	content: [
		"./pages/**/*.{js,ts,jsx,tsx}",
		"./components/**/*.{js,ts,jsx,tsx}",
	],
	darkMode: 'class',
	theme: {
	  extend: {
		colors: {
			brand: {
			  blue: "#3B82F6",   // primary
			  green: "#10B981",  // success
			  red: "#EF4444",    // danger
			  gray: "#6B7280",   // muted text
			  dark: "#111827",   // sidebar
			  light: "#F9FAFB",  // backgrounds
	  }
	},
	plugins: [],
  },
	}
}