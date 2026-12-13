import { redirect } from '@sveltejs/kit';
import { SESSION_COOKIE, verifySessionCookie } from '$lib/server/auth.js';

// The dashboard and its login check a cookie and read live data on every request, so they
// stay server-rendered while the rest of the site is prerendered (see src/routes/+layout.js).
export const prerender = false;

export async function load({ cookies, url }) {
	if (url.pathname === '/admin/login') {
		return {};
	}

	if (!verifySessionCookie(cookies.get(SESSION_COOKIE))) {
		redirect(303, '/admin/login');
	}

	return {};
}
