// Dinner night event details, shared by the homepage banner and the /dinner-night page.
// Kept in a JS module (not a static JSON fetch) so the details are baked into the
// prerendered HTML and show without a loading state.
//
// Anything still to be confirmed with Pachas is `null` and renders as a "TBC" marker.
// Fill these in (and check the marker is gone) before this goes live.
export const dinnerNight = {
	title: 'Dinner Night at Pachas',
	urgency: 'Limited time only, before Christmas',
	tagline: 'An evening of bubbles, a beautiful main and something sweet to finish.',
	date: null, // TBC: e.g. 'Friday, 23 January 2027'
	time: null, // TBC: e.g. 'From 18:30'
	price: 'R850',
	priceBasis: null, // TBC: 'per person' or 'per couple'
	includes: ['A glass of Prosecco on arrival', 'One main course', 'One dessert'],
	phone: '012 460 5063',
	phoneHref: 'tel:+27124605063',
	email: 'mail@pachas.co.za'
};
