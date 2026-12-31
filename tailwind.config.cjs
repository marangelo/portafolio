/** @type {import('tailwindcss').Config} */
const shape = {
	"--rounded-box": "0.75rem",
	"--rounded-btn": "9999px",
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
					"primary": "#171717",
					"primary-content": "#ffffff",
					"secondary": "#404040",
					"secondary-content": "#ffffff",
					"accent": "#171717",
					"accent-content": "#ffffff",
					"neutral": "#171717",
					"neutral-content": "#ffffff",
					"base-100": "#ffffff",
					"base-200": "#f5f5f5",
					"base-300": "#e5e5e5",
					"base-content": "#171717",
					...shape,
				},
			},
			{
				"portfolio-dark": {
					"color-scheme": "dark",
					"primary": "#fafafa",
					"primary-content": "#0a0a0a",
					"secondary": "#d4d4d4",
					"secondary-content": "#171717",
					"accent": "#fafafa",
					"accent-content": "#0a0a0a",
					"neutral": "#262626",
					"neutral-content": "#ededed",
					"base-100": "#0a0a0a",
					"base-200": "#171717",
					"base-300": "#262626",
					"base-content": "#ededed",
					...shape,
				},
			},
		],
		darkTheme: "portfolio-dark",
		logs: false,
	},
}
