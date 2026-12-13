import { json } from '@sveltejs/kit';
import { getStore } from '@netlify/blobs';

const SOCIAL_HOSTS = /facebook\.|instagram\.|tiktok\.|twitter\.|x\.com|linkedin\./;

// Same list as src/lib/analytics.js. The browser already skips these, this catches
// anything that posts here directly.
const BOT_UA =
	/bot|crawl|spider|slurp|headless|lighthouse|pagespeed|gtmetrix|phantom|puppeteer|playwright|selenium|python|curl|wget|httpclient|axios|node-fetch|go-http|java\/|gpt|chatgpt|claude|anthropic|perplexity|bytespider|ccbot|facebookexternalhit/i;

// One request carries a whole visit's pageviews (see src/lib/analytics.js).
const MAX_EVENTS = 50;
// Pageviews are sent when the visitor leaves the page; anything older than this is dropped
// rather than stored with a doubtful time.
const MAX_AGE_MS = 1000 * 60 * 60 * 12;

function parseUserAgent(ua = '') {
	const isTablet = /Tablet|iPad/.test(ua);
	const isMobile = !isTablet && /Mobile|Android|iPhone|iPod/.test(ua);
	const device = isTablet ? 'tablet' : isMobile ? 'mobile' : 'desktop';

	let browser = 'Other';
	if (/Edg\//.test(ua)) browser = 'Edge';
	else if (/Chrome\//.test(ua) && !/Chromium/.test(ua)) browser = 'Chrome';
	else if (/Firefox\//.test(ua)) browser = 'Firefox';
	else if (/Safari\//.test(ua) && !/Chrome/.test(ua)) browser = 'Safari';

	return { device, browser };
}

function bucketReferrer(referrer) {
	if (!referrer) return 'Direct';
	try {
		const host = new URL(referrer).hostname.replace(/^www\./, '');
		if (/google\./.test(host)) return 'Google';
		if (/bing\./.test(host)) return 'Bing';
		if (SOCIAL_HOSTS.test(host)) return 'Social';
		return host;
	} catch {
		return 'Direct';
	}
}

function isValidPath(path) {
	return typeof path === 'string' && path.startsWith('/') && !path.startsWith('/admin');
}

export async function POST({ request, platform }) {
	let body;
	try {
		body = await request.json();
	} catch {
		return json({ ok: false }, { status: 400 });
	}

	const ua = request.headers.get('user-agent') ?? '';
	if (BOT_UA.test(ua)) {
		return json({ ok: true, skipped: true });
	}

	// New clients send `{ events: [...] }`; a single pageview object is still accepted so that
	// visitors with an older copy of the site's script open keep being counted.
	const incoming = Array.isArray(body?.events) ? body.events.slice(0, MAX_EVENTS) : [body];
	const valid = incoming.filter((e) => e && isValidPath(e.path));
	if (valid.length === 0) {
		return json({ ok: false }, { status: 400 });
	}

	const geo = platform?.context?.geo;
	const { device, browser } = parseUserAgent(ua);
	const now = Date.now();

	const events = [];
	for (const { path, referrer, utmSource, utmMedium, utmCampaign, ago } of valid) {
		const agoMs = Number.isFinite(ago) ? Math.max(0, ago) : 0;
		if (agoMs > MAX_AGE_MS) continue;

		events.push({
			timestamp: new Date(now - agoMs).toISOString(),
			path,
			referrerSource: bucketReferrer(referrer),
			utmSource: utmSource || null,
			utmMedium: utmMedium || null,
			utmCampaign: utmCampaign || null,
			country: geo?.country?.name ?? null,
			city: geo?.city ?? null,
			device,
			browser
		});
	}

	// One blob per pageview, as before, so the /admin dashboard reads them unchanged.
	const store = getStore('analytics');
	await Promise.all(
		events.map((event) =>
			store.setJSON(`events/${event.timestamp.slice(0, 10)}/${crypto.randomUUID()}`, event)
		)
	);

	return json({ ok: true, stored: events.length });
}
