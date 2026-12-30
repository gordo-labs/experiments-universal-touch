// Entry point for Cloudflare Workers. It serves the static files of out/ and keeps what
// Vercel did around them: HTTPS, which browsers require for the camera, and its header.
const HOST = "stars.gordo.design";
const HSTS = "max-age=63072000";

const worker = {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.protocol === "http:" && url.hostname === HOST) {
      url.protocol = "https:";
      return new Response(null, { status: 308, headers: { Location: url.href, "Strict-Transport-Security": HSTS } });
    }

    const response = await env.ASSETS.fetch(request);
    const headers = new Headers(response.headers);
    headers.set("Strict-Transport-Security", HSTS);
    // Keep the test address out of search engines.
    if (url.hostname.endsWith(".workers.dev")) headers.set("X-Robots-Tag", "noindex");
    return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
  },
};

export default worker;
