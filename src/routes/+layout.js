// Every public page is built as plain HTML at deploy time, so Netlify serves it as a static
// file and no function runs when someone opens it. Pages that genuinely need the server
// (/admin and its login) switch this off in src/routes/admin/+layout.server.js, and
// /api/track is an endpoint, which is never prerendered unless it says so itself.
export const prerender = true;
