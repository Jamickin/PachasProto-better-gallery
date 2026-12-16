<script>
	import { dateNight as event } from '$lib/dateNight.js';
</script>

<!-- Date Night feature. Sits inside the homepage award banner ("Best Romantic 2026") and
     links to /date-night for the full details. On phones it becomes the lower half of the
     award card (negative margins match the card's p-5) so there is only one box. -->
<div
	role="region"
	aria-labelledby="date-night-banner-title"
	class="mt-10 bg-white p-7 text-center max-md:-mx-7 max-md:-mb-7 max-md:rounded-b-lg max-md:border-t-4 max-md:border-rose-500 md:rounded-lg md:border-l-4 md:border-rose-500 md:p-10 md:shadow-md"
>
	<p class="text-xs font-semibold tracking-widest text-rose-700 uppercase">{event.when}</p>

	<h3 id="date-night-banner-title" class="mt-2 text-2xl font-semibold text-gray-800">
		Celebrate with us at Date Night
	</h3>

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
		<span class="ml-1">{event.priceBasis}</span>
	</p>

	<div class="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
		<a href="/date-night" class="btn btn-primary no-underline">See the details</a>
		<a href={event.phoneHref} class="btn btn-secondary no-underline">Call to book</a>
	</div>
</div>
