/** @type {import('tailwindcss').Config} */
const shape = {
	"--rounded-box": "0.75rem",
	"--rounded-btn": "0.5rem",
	"--btn-text-case": "none",
};

module.exports = {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {},
	},
	plugins: [require("@tailwindcss/typography"), require("daisyui")],
	daisyui: {
		// The first theme is the default; darkTheme follows the system preference.
		themes: [
			{
				"portfolio-light": {
					"color-scheme": "light",
					"primary": "#4338ca",
					"primary-content": "#ffffff",
					"secondary": "#334155",
					"secondary-content": "#ffffff",
					"accent": "#4338ca",
					"accent-content": "#ffffff",
					"neutral": "#1f2937",
					"neutral-content": "#ffffff",
					"base-100": "#ffffff",
					"base-200": "#f3f4f6",
					"base-300": "#e2e5ea",
					"base-content": "#1f2937",
					...shape,
				},
			},
			{
				"portfolio-dark": {
					"color-scheme": "dark",
					"primary": "#a5b4fc",
					"primary-content": "#1e1b4b",
					"secondary": "#cbd5e1",
					"secondary-content": "#1e293b",
					"accent": "#a5b4fc",
					"accent-content": "#1e1b4b",
					"neutral": "#2b333d",
					"neutral-content": "#e5e9ef",
					"base-100": "#1a2027",
					"base-200": "#14191f",
					"base-300": "#2b333d",
					"base-content": "#dfe4ea",
					...shape,
				},
			},
		],
		darkTheme: "portfolio-dark",
		logs: false,
	},
}
