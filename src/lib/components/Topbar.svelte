<script>
	import { onMount, onDestroy } from 'svelte';
	import { browser } from '$app/environment';

	const SCROLL_DELTA_THRESHOLD = 5;

	let hideTitle = $state(false);
	let isScrolled = $state(false);
	let lastScrollY = 0;

	const handleScroll = () => {
		const currentScrollY = window.scrollY;
		isScrolled = currentScrollY > 10;

		if (currentScrollY <= 50) {
			hideTitle = false;
		} else if (currentScrollY - lastScrollY > SCROLL_DELTA_THRESHOLD) {
			hideTitle = true;
		} else if (lastScrollY - currentScrollY > SCROLL_DELTA_THRESHOLD) {
			hideTitle = false;
		}

		lastScrollY = currentScrollY;
	};

	onMount(() => {
		if (browser) {
			window.addEventListener('scroll', handleScroll);
			handleScroll();
		}
	});

	onDestroy(() => {
		if (browser) {
			window.removeEventListener('scroll', handleScroll);
		}
	});
</script>

<header
	class:shadow-md={isScrolled}
	class:bg-white={isScrolled}
	class:bg-opacity-95={isScrolled}
	class="fixed top-0 left-0 z-[99] flex w-full flex-col items-center justify-between px-6 py-3 transition-all duration-300 max-md:hidden md:px-12 lg:px-20 {hideTitle
		? '-translate-y-36'
		: ''}"
>
	<div class="flex justify-center">
		<a href="/" class="block transition duration-300 hover:scale-105">
			<img
				class="h-28 object-contain md:h-36"
				src="/pachas_logo.jpg"
				alt="Pachas Restaurant Logo"
				width="1000"
				height="397"
			/>
		</a>
	</div>

	<nav class="mt-2 flex flex-wrap items-center justify-center">
		<div class="flex gap-2 py-3 text-sm font-medium uppercase md:gap-4 md:text-base lg:gap-6">
			<a
				href="/dinner-night"
				class="border-b-2 border-transparent px-2 py-1 text-rose-700 no-underline transition-all hover:border-rose-500 hover:text-rose-600"
				>Dinner Night</a
			>
			<a
				href="/menu"
				class="border-b-2 border-transparent px-2 py-1 no-underline transition-all hover:border-rose-500 hover:text-rose-600"
				>Menu</a
			>
			<a
				href="/private-dining"
				class="border-b-2 border-transparent px-2 py-1 no-underline transition-all hover:border-rose-500 hover:text-rose-600"
				>Private Dining & Events</a
			>
			<a
				href="/gallery"
				class="border-b-2 border-transparent px-2 py-1 no-underline transition-all hover:border-rose-500 hover:text-rose-600"
				>Gallery</a
			>
			<a
				href="/contact-reservations"
				class="border-b-2 border-transparent px-2 py-1 no-underline transition-all hover:border-rose-500 hover:text-rose-600"
				>Contact & Reservations</a
			>
			<a
				href="/wine-list"
				class="border-b-2 border-transparent px-2 py-1 no-underline transition-all hover:border-rose-500 hover:text-rose-600"
				>Wine List</a
			>
			<a
				href="/light-lunch"
				class="border-b-2 border-transparent px-2 py-1 no-underline transition-all hover:border-rose-500 hover:text-rose-600"
				>Light Lunch Menu</a
			>
		</div>
	</nav>
</header>
