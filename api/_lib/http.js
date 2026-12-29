// Small helpers so the handlers run the same on Vercel and in the Vite dev server.
export function sendJson(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}

export function getQuery(req) {
  if (req.query) return req.query;
  return Object.fromEntries(new URL(req.url, 'http://localhost').searchParams);
}

const MAX_BODY_BYTES = 100_000; // files go straight to Supabase, so a form is always far smaller

/** Reads a form post. Throws for anything but a small JSON object sent from this website's own pages. */
export async function getJsonBody(req) {
  const { origin, host, 'x-forwarded-host': publicHost, 'content-length': length } = req.headers ?? {};
  if (origin && new URL(origin).host !== (publicHost ?? host)) throw new Error('Sent from another website');
  if (Number(length) > MAX_BODY_BYTES) throw new Error('Too large');

  let body = req.body;
  if (body === undefined) {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    body = Buffer.concat(chunks).toString('utf8') || '{}';
  }
  if (typeof body === 'string') body = JSON.parse(body);
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw new Error('Not a JSON object');
  return body;
}

/** The visitor's address as Vercel reports it, for simple abuse limits. */
export function clientAddress(req) {
  return String(req.headers?.['x-forwarded-for'] ?? 'local').split(',')[0].trim();
}

/** On Vercel every external service must be configured; locally missing ones fall back to dry-run. */
export const isProduction = Boolean(process.env.VERCEL) || process.env.NODE_ENV === 'production';
