// Asks Cloudflare's free family filter (1.1.1.2) whether a website named in a form is a known malware or phishing site.
// Only the website name is sent, never the message or the sender.
export const UNSAFE_LINK = 'A link in your message is listed as unsafe. Remove it and send again.';

const LOOKUP = 'https://security.cloudflare-dns.com/dns-query';
const HOST = /(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}\b/gi;
const MAX_HOSTS = 10;

/** Every website name written anywhere in the form, without repeats. */
export function hostsIn(body) {
  const text = JSON.stringify(body, (key, value) => (key === 'captcha' ? undefined : value)).replace(/\\[nrt"\\]/g, ' ');
  return [...new Set((text.match(HOST) ?? []).map((host) => host.toLowerCase()))];
}

async function isUnsafe(host) {
  try {
    const reply = await fetch(`${LOOKUP}?name=${encodeURIComponent(host)}&type=A`, {
      headers: { accept: 'application/dns-json' },
      signal: AbortSignal.timeout(4000),
    });
    if (!reply.ok) throw new Error(`HTTP ${reply.status}`);
    // the filter answers 0.0.0.0 for a site it blocks
    return ((await reply.json()).Answer ?? []).some(({ data }) => data === '0.0.0.0');
  } catch (err) {
    // a real customer is not turned away because the lookup is down
    console.error('[links] lookup failed', err.message);
    return false;
  }
}

/** True for a known bad link, or for a message with more links than any real enquiry has. */
export async function hasUnsafeLink(body) {
  const hosts = hostsIn(body);
  return hosts.length > MAX_HOSTS || (await Promise.all(hosts.map(isUnsafe))).includes(true);
}
