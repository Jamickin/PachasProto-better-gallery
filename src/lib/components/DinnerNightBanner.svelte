<script>
	import { dinnerNight as event } from '$lib/dinnerNight.js';
</script>

<!-- Dinner night feature. Sits inside the homepage award banner ("Best Romantic 2026") and
     links to /dinner-night for the full details. A div, not a <section>: the unlayered
     `section` rule in app.css would override bg-white. -->
<div
	role="region"
	aria-labelledby="dinner-night-banner-title"
	class="mt-8 rounded-lg border-l-4 border-rose-500 bg-white p-5 text-center shadow-md sm:p-8"
>
	{#if event.urgency}
		<p class="text-xs font-semibold tracking-widest text-rose-700 uppercase">{event.urgency}</p>
	{/if}

	<h3 id="dinner-night-banner-title" class="mt-2 text-2xl font-semibold text-gray-800">
		Celebrate with us at our Dinner Night
	</h3>

	<p class="mt-2 text-gray-700">
		{#if event.date}
			{event.date}{#if event.time}&nbsp;· {event.time}{/if}
		{:else}
			<span class="tbc">Date TBC</span>
		{/if}
	</p>

	<ul class="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:justify-center">
		{#each event.includes as item}
			<li
				class="rounded-full bg-rose-50 px-4 py-2 text-sm font-medium text-rose-800 ring-1 ring-rose-100"
			>
				{item}
			</li>
		{/each}
	</ul>

	<p class="mt-5 text-gray-700">
		<span class="text-3xl font-bold text-rose-700">{event.price}</span>
		{#if event.priceBasis}
			<span class="ml-1">{event.priceBasis}</span>
		{:else}
			<span class="tbc ml-1">per person or per couple TBC</span>
		{/if}
		<span class="block text-sm text-gray-600">All included</span>
	</p>

	<div class="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
		<a href="/dinner-night" class="btn btn-primary no-underline">See the details</a>
		<a href={event.phoneHref} class="btn btn-secondary no-underline">Call to book</a>
	</div>
</div>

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
