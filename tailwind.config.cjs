/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			colors: {
				arena: '#F7F1E8',
				'marfil-calido': '#FCF8F2',
				terracota: '#C98C5A',
				oliva: '#8B8A65',
				grafito: '#403A36',
				neblina: '#E7DDD0',
			},
			boxShadow: {
				soft: '0 10px 30px -14px rgba(45, 37, 31, 0.25)',
			},
		},
	},
	plugins: [],
};
