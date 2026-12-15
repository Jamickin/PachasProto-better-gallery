<script>
	import { page } from '$app/stores';
	import { afterNavigate } from '$app/navigation';
	import { browser } from '$app/environment';
	import { trackPageview } from '$lib/analytics.js';
	import Sidebar from '$lib/components/Sidebar.svelte';
	import Topbar from '$lib/components/Topbar.svelte';
	import HomeHero from '$lib/components/HomeHero.svelte';
	import '../app.css';

	let { children } = $props();

	let isAdmin = $derived($page.url.pathname.startsWith('/admin'));
	let shareImage = $derived(
		'https://pachas.co.za/images/share/' +
			($page.url.pathname.startsWith('/date-night') ? 'date-night-share.jpg' : 'pachas-share.jpg')
	);
	// On the homepage the header shows only the wordmark and runs straight into the cherries hero
	let isHome = $derived($page.url.pathname === '/');
	let scrolled = $state(false);

	afterNavigate(({ to }) => {
		if (browser && to?.url) {
			trackPageview(to.url);
		}
	});
</script>

<svelte:head>
	{#if !isAdmin}
		<meta property="og:site_name" content="Pachas Restaurant" />
		<meta property="og:type" content="website" />
		<meta property="og:locale" content="en_ZA" />
		<meta property="og:url" content={'https://pachas.co.za' + $page.url.pathname} />
		<meta property="og:image" content={shareImage} />
		<meta property="og:image:width" content="1200" />
		<meta property="og:image:height" content="630" />
		<meta property="og:image:alt" content="Pachas Restaurant" />
		<meta name="twitter:card" content="summary_large_image" />
		<script type="application/ld+json">
			{
				"@context": "https://schema.org",
				"@type": "Restaurant",
				"name": "Pachas Restaurant",
				"image": "https://pachas.co.za/pachas_logo.jpg",
				"telephone": "+27124605063",
				"address": {
					"@type": "PostalAddress",
					"streetAddress": "22 Dely Road, The Club Retail",
					"addressLocality": "Hazelwood",
					"addressRegion": "Gauteng",
					"postalCode": "0181",
					"addressCountry": "ZA"
				},
				"geo": {
					"@type": "GeoCoordinates",
					"latitude": -25.778474,
					"longitude": 28.254576
				},
				"url": "https://pachas.co.za",
				"servesCuisine": ["South African", "Steakhouse", "Seafood"],
				"priceRange": "$$$$",
				"openingHours": ["Mo-Sa 11:30-14:30", "Mo-Sa 17:30-20:30", "Su 11:30-14:30"]
			}
		</script>
	{/if}
</svelte:head>

<svelte:window onscroll={() => (scrolled = window.scrollY > 10)} />

{#if !isAdmin}
	<header class="max-md:hidden"><Topbar home={isHome}></Topbar></header>
	<header
		class="fixed top-0 left-0 z-30 w-full bg-white py-3 transition-shadow min-md:hidden"
		class:shadow-sm={!isHome || scrolled}
	>
		<a href="/" class="block text-center transition-transform duration-300 hover:scale-105">
			<img
				class="mx-auto h-14 object-contain"
				src={isHome ? '/images/brand/pachas-wordmark-v2.webp' : '/pachas_logo.jpg'}
				alt="Pachas Restaurant"
				width={isHome ? 628 : 1000}
				height={isHome ? 255 : 397}
				fetchpriority="high"
			/>
		</a>
	</header>
	<div class="min-md:hidden"><Sidebar></Sidebar></div>

	{#if isHome}<HomeHero />{/if}

	<main class="mb-24 px-8 max-md:px-4 {isHome ? 'mt-12 md:mt-16' : 'mt-68 max-md:mt-24'}">
		{@render children()}
	</main>
{:else}
	{@render children()}
{/if}
