<!--
	Homepage hero. The header shows only the PACHAS wordmark on the homepage,
	and the cherries from the logo grow into the hero right under it, on the
	same white, so header and hero read as one piece. The band curves away
	onto the leaf background below.
-->
<section class="home-hero relative w-full bg-white pt-24 pb-16 text-center md:pt-60 md:pb-20" aria-label="Welcome">
	<div class="relative mx-auto flex max-w-md flex-col items-center px-6">
		<div class="cherry-glow" aria-hidden="true"></div>
		<img
			class="cherries relative w-44 md:w-60"
			src="/images/brand/pachas-cherries-sm.webp"
			alt="Pachas cherries"
			width="400"
			height="369"
			fetchpriority="high"
		/>
		<div class="relative mt-6 text-sm font-semibold tracking-[0.25em] text-rose-700 uppercase">
			Fine dining in Pretoria
		</div>
		<div class="relative mt-1 text-xs tracking-[0.3em] text-gray-600 uppercase">Est. 1985</div>
		<div class="relative mt-6 flex flex-wrap justify-center gap-3">
			<a
				href="/menu"
				class="rounded-full bg-rose-600 px-6 py-3 font-semibold text-white no-underline shadow-md transition-colors hover:bg-rose-700"
				>See the menu</a
			>
			<a
				href="tel:+27124605063"
				class="rounded-full border-2 border-rose-600 px-6 py-3 font-semibold text-rose-700 no-underline transition-colors hover:bg-rose-50"
				>Book a table</a
			>
		</div>
	</div>
</section>

<style>
	.home-hero {
		border-bottom-left-radius: 50% 40px;
		border-bottom-right-radius: 50% 40px;
		box-shadow: 0 10px 24px -14px rgb(15 23 42 / 0.18);
	}
	.cherry-glow {
		position: absolute;
		top: -8%;
		left: 50%;
		width: 20rem;
		height: 20rem;
		transform: translateX(-50%);
		border-radius: 9999px;
		background: radial-gradient(circle, rgb(244 63 94 / 0.1) 0%, rgb(244 63 94 / 0) 65%);
	}
	.cherries {
		/* the image is on white (no alpha, ~9KB) so it loads fast; multiply lets the glow show through the white */
		mix-blend-mode: multiply;
		transform-origin: 62% 4%;
		animation: sway 6s ease-in-out infinite;
	}
	@keyframes sway {
		0%,
		100% {
			transform: rotate(-2deg);
		}
		50% {
			transform: rotate(2deg);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.cherries {
			animation: none;
		}
	}
</style>
