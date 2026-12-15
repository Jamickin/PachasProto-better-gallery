// Date Night details, shared by the homepage feature (DateNightBanner.svelte) and the
// /date-night page. Kept in a JS module (not a static JSON fetch) so the details are baked
// into the prerendered HTML and show without a loading state.
export const dateNight = {
	title: 'Date Night at Pachas',
	when: 'Every Monday and Tuesday',
	tagline:
		'Bubbles on arrival, three courses and someone special across the table. Every Monday and Tuesday.',
	price: 'R850',
	priceBasis: 'per person',
	includes: [
		'A glass of Valdo Prosecco on arrival',
		'A starter',
		'Your choice of main',
		'Your choice of dessert'
	],
	phone: '012 460 5063',
	phoneHref: 'tel:+27124605063',
	email: 'mail@pachas.co.za'
};
