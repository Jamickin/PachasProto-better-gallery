<script>
	import { dateNight as event } from '$lib/dateNight.js';
</script>

<svelte:head>
	<title>{event.title} | Pachas Restaurant Pretoria</title>
	<meta
		name="description"
		content="Date Night at Pachas Restaurant in Pretoria, every Monday and Tuesday: Prosecco on arrival, a starter, a choice of main and a choice of dessert for {event.price} {event.priceBasis}."
	/>
	<link rel="canonical" href="https://pachas.co.za/date-night" />
	<meta property="og:title" content="{event.title}" />
	<meta
		property="og:description"
		content="Every Monday and Tuesday: Prosecco on arrival, a starter, a choice of main and a choice of dessert for {event.price} {event.priceBasis}."
	/>
</svelte:head>

<section class="panel mx-auto max-w-3xl md:px-12 md:pt-8 md:pb-12">
	<div class="mb-8 pt-6 text-center">
		<p class="text-xs font-semibold tracking-widest text-rose-700 uppercase">{event.when}</p>
		<h1 class="section-title mt-2">{event.title}</h1>
		<p class="mt-4 mb-2 text-gray-600">{event.tagline}</p>
		<p class="mb-8 text-sm text-gray-600">From Pretoria's Best Romantic restaurant of 2026.</p>
	</div>

	<div class="mx-auto max-w-xl rounded-lg bg-white p-3 shadow-md sm:p-4">
		<enhanced:img
			src="../../lib/images/food/Dessert_Top.jpg"
			alt="Desserts at Pachas Restaurant"
			class="aspect-[4/3] w-full rounded-md object-cover"
		/>
	</div>

	<div class="card-highlight mt-10">
		<dl class="grid grid-cols-1 gap-6 text-center sm:grid-cols-2">
			<div>
				<dt class="text-sm font-semibold tracking-wide text-gray-600 uppercase">When</dt>
				<dd class="mt-1 text-lg text-gray-800">{event.when}</dd>
			</div>
			<div>
				<dt class="text-sm font-semibold tracking-wide text-gray-600 uppercase">Price</dt>
				<dd class="mt-1">
					<span class="text-3xl font-bold text-rose-700">{event.price}</span>
					<span class="text-lg text-gray-800">{event.priceBasis}</span>
				</dd>
			</div>
		</dl>

		<div
			class="my-8 h-px w-full bg-gradient-to-r from-transparent via-rose-500 to-transparent"
		></div>

		<h2 class="section-subheading text-center">What's included</h2>
		<ul class="mx-auto mt-8 max-w-sm space-y-3 text-gray-700">
			{#each event.includes as item}
				<li class="list-item">
					<svg
						class="list-item-icon shrink-0"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
						aria-hidden="true"
					>
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"
						></path>
					</svg>
					<span class="text-lg">{item}</span>
				</li>
			{/each}
		</ul>
	</div>

	<div class="card mt-10 text-center">
		<h2 class="section-subheading">Book your table</h2>
		<p class="mt-6">Booking ahead is recommended.</p>
		<div class="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
			<a href={event.phoneHref} class="btn btn-primary no-underline">Call {event.phone}</a>
			<a href="mailto:{event.email}" class="btn btn-secondary no-underline">Email us</a>
		</div>
		<p class="text-small mt-4">
			Or see our <a href="/contact-reservations" class="text-rose-700 underline hover:text-rose-500"
				>contact details and kitchen hours</a
			>.
		</p>
	</div>
</section>
