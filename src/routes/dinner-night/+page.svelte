<script>
	import { dinnerNight as event } from '$lib/dinnerNight.js';
</script>

<svelte:head>
	<title>{event.title} | Pachas Restaurant Pretoria</title>
	<meta
		name="description"
		content="Dinner night at Pachas Restaurant in Pretoria: a glass of Prosecco on arrival, a main course and a dessert, all included for {event.price}."
	/>
	<link rel="canonical" href="https://pachas.co.za/dinner-night" />
</svelte:head>

<section class="mx-auto max-w-3xl">
	<div class="mb-8 text-center">
		<p class="text-xs font-semibold tracking-widest text-rose-700 uppercase">
			{event.urgency ?? 'Upcoming event'}
		</p>
		<h1 class="section-title mt-2">{event.title}</h1>
		<p class="mt-4 mb-2 text-gray-600">{event.tagline}</p>
		<p class="mb-8 text-sm text-gray-600">From Pretoria's Best Romantic restaurant of 2026.</p>
	</div>

	<div class="overflow-hidden rounded-lg shadow-lg">
		<enhanced:img
			src="../../lib/images/food/Dessert_Top.jpg"
			alt="Desserts at Pachas Restaurant"
			class="h-56 w-full object-cover sm:h-72"
		/>
	</div>

	<div class="card-highlight mt-8">
		<dl class="grid grid-cols-1 gap-6 text-center sm:grid-cols-2">
			<div>
				<dt class="text-sm font-semibold tracking-wide text-gray-600 uppercase">When</dt>
				<dd class="mt-1 text-lg text-gray-800">
					{#if event.date}
						{event.date}
					{:else}
						<span class="tbc">Date TBC</span>
					{/if}
					{#if event.time}
						<span class="block text-base text-gray-700">{event.time}</span>
					{:else}
						<span class="tbc mt-2">Time TBC</span>
					{/if}
				</dd>
			</div>
			<div>
				<dt class="text-sm font-semibold tracking-wide text-gray-600 uppercase">Price</dt>
				<dd class="mt-1">
					<span class="text-3xl font-bold text-rose-700">{event.price}</span>
					{#if event.priceBasis}
						<span class="text-lg text-gray-800">{event.priceBasis}</span>
					{:else}
						<span class="tbc mt-2">per person or per couple TBC</span>
					{/if}
					<span class="block text-sm text-gray-600">All included</span>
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

	<div class="card mt-8 text-center">
		<h2 class="section-subheading">Book your table</h2>
		<p class="mt-6">Space is limited, so please book ahead.</p>
		<div class="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
			<a href={event.phoneHref} class="btn btn-primary no-underline">Call {event.phone}</a>
			<a href="mailto:{event.email}" class="btn btn-secondary no-underline">Email us</a>
		</div>
		<p class="text-small mt-4">
			Or see our <a href="/contact-reservations" class="text-rose-700 underline hover:text-rose-500"
				>contact details and trading hours</a
			>.
		</p>
	</div>
</section>

<style>
	/* Placeholder marker for details still to be confirmed. Should not appear once live. */
	.tbc {
		display: inline-block;
		border-radius: 0.25rem;
		background-color: #fef3c7;
		color: #92400e;
		padding: 0.125rem 0.5rem;
		font-size: 0.875rem;
		font-weight: 600;
	}
</style>
