<script>
	import { page } from '$app/stores';

	let notFound = $derived($page.status === 404);
</script>

<svelte:head>
	<title>{notFound ? 'Page not found' : 'Something went wrong'} | Pachas Restaurant Pretoria</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<section class="panel max-md:py-4 md:pt-4 md:pb-12">
	<div class="card mx-auto max-w-xl text-center">
		<img
			src="/images/brand/pachas-cherries-sm.webp"
			alt=""
			width="400"
			height="369"
			class="mx-auto w-28 mix-blend-multiply"
		/>
		<div class="mt-4 text-xs font-semibold tracking-[0.3em] text-rose-700 uppercase">
			Error {$page.status}
		</div>
		<h1 class="mt-2 text-3xl font-bold">
			{notFound ? "We couldn't find that page" : 'Something went wrong'}
		</h1>
		<div class="mt-3 text-gray-600">
			{notFound
				? 'It may have moved, or the link may be old. These should get you where you need to be.'
				: 'Please try again in a moment, or use one of these links.'}
		</div>
		<nav class="mt-8 grid grid-cols-2 gap-3" aria-label="Helpful links">
			<a href="/" class="btn btn-primary no-underline">Home</a>
			<a href="/menu" class="btn btn-secondary no-underline">Menu</a>
			<a href="/date-night" class="btn btn-secondary no-underline">Date Night</a>
			<a href="/contact-reservations" class="btn btn-secondary no-underline">Contact</a>
		</nav>
		<div class="mt-6 text-sm text-gray-600">
			Or call us on
			<a href="tel:+27124605063" class="font-semibold text-rose-700 underline">012 460 5063</a>
		</div>
	</div>
</section>
