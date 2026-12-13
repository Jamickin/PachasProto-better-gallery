// First-party pageview tracking (see /api/track and the /admin dashboard).
//
// Each pageview is queued in memory and the queue is sent in one request when the visitor
// leaves or hides the page, instead of one request per page. Every request to /api/track is a
// Netlify function call, so a visit that looks at four pages now costs one call, not four.
// Automated browsers (crawlers, AI agents, test tools) are not tracked at all.

const BOT_UA =
	/bot|crawl|spider|slurp|headless|lighthouse|pagespeed|gtmetrix|phantom|puppeteer|playwright|selenium|python|curl|wget|httpclient|axios|node-fetch|go-http|java\/|gpt|chatgpt|claude|anthropic|perplexity|bytespider|ccbot|facebookexternalhit/i;

// A busy visit still gets sent before the queue grows large.
const MAX_QUEUE = 20;

let queue = [];
let listening = false;

function isLikelyBot() {
	return navigator.webdriver === true || BOT_UA.test(navigator.userAgent || '');
}

function flush() {
	if (queue.length === 0) return;

	const now = Date.now();
	// `ago` (ms before sending) lets the server work out each pageview's time with its own
	// clock, so a visitor's wrong device clock can't skew the dashboard.
	const events = queue.map(({ at, ...event }) => ({ ...event, ago: Math.max(0, now - at) }));
	queue = [];

	const payload = JSON.stringify({ events });

	if (navigator.sendBeacon) {
		navigator.sendBeacon('/api/track', new Blob([payload], { type: 'application/json' }));
	} else {
		fetch('/api/track', { method: 'POST', body: payload, keepalive: true });
	}
}

function listen() {
	if (listening) return;
	listening = true;

	// `visibilitychange` to hidden is the last event browsers reliably fire when a tab is
	// closed, switched away from or the phone is locked; `pagehide` covers older Safari.
	document.addEventListener('visibilitychange', () => {
		if (document.visibilityState === 'hidden') flush();
	});
	window.addEventListener('pagehide', flush);
}

export function trackPageview(url) {
	if (url.pathname.startsWith('/admin')) return;
	if (isLikelyBot()) return;

	queue.push({
		at: Date.now(),
		path: url.pathname,
		referrer: document.referrer,
		utmSource: url.searchParams.get('utm_source'),
		utmMedium: url.searchParams.get('utm_medium'),
		utmCampaign: url.searchParams.get('utm_campaign')
	});

	listen();

	if (queue.length >= MAX_QUEUE) flush();
}
