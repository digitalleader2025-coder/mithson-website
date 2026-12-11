// The site-wide Cloudflare Turnstile check. POST { token } → { ok }. GET (not on the live site) says which keys were found.
import { clientAddress, getJsonBody, isProduction, sendJson } from './_lib/http.js';
import { TEST_SECRET_KEY, TEST_SITE_KEY } from '../src/content/brochureRequest.js';

export default async function handler(req, res) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (req.method === 'GET' && !isProduction) {
    return sendJson(res, 200, {
      turnstileSecret: Boolean(secret),
      turnstileSiteKey: Boolean(process.env.VITE_TURNSTILE_SITE_KEY),
      userCheckKey: Boolean(process.env.USER_CHECK),
      // true only for the user's own key: empty means the form falls back to Google's pass-everyone test key
      recaptchaSiteKey: ![undefined, '', TEST_SITE_KEY].includes(process.env.VITE_RECAPTCHA_SITE_KEY),
      recaptchaSecret: ![undefined, '', TEST_SECRET_KEY].includes(process.env.RECAPTCHA_SECRET_KEY),
    });
  }
  if (req.method !== 'POST') return sendJson(res, 405, { error: 'Method not allowed.' });

  // Without a secret there is nothing to check against; locking every visitor out would be worse
  if (!secret) {
    console.error('[verify] TURNSTILE_SECRET_KEY is not set');
    return sendJson(res, 200, { ok: true, skipped: true });
  }

  let token;
  try {
    ({ token } = await getJsonBody(req));
  } catch {
    return sendJson(res, 400, { ok: false });
  }
  if (typeof token !== 'string' || !token || token.length > 4000) return sendJson(res, 400, { ok: false });

  try {
    const address = clientAddress(req);
    const reply = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret, response: token, ...(address !== 'local' && { remoteip: address }) }),
      signal: AbortSignal.timeout(8000),
    });
    const result = await reply.json();
    console.log(`[verify] Turnstile ${result.success ? 'passed' : `refused: ${result['error-codes']}`}`);
    return sendJson(res, result.success ? 200 : 403, { ok: result.success === true });
  } catch (err) {
    // Cloudflare could not be reached: do not close the website to customers
    console.error('[verify] could not reach Cloudflare', err.message);
    return sendJson(res, 200, { ok: true, skipped: true });
  }
}
