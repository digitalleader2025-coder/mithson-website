// POST /api/brochure → checks the person and the reCAPTCHA, records the request, then returns short-lived brochure links.
import { randomUUID } from 'node:crypto';
import { BROCHURE_RATE_LIMIT, TEST_SECRET_KEY, brochureErrors } from '../src/content/brochureRequest.js';
import { isNewTemporaryDomain, isPublicNumber, isTemporaryEmail } from './_lib/temporaryContacts.js';
import { brochureLinks, isSupabaseConfigured, saveEnquiry } from './_lib/supabase.js';
import { sendEnquiryEmail } from './_lib/mailer.js';
import { UNSAFE_LINK, hasUnsafeLink } from './_lib/unsafeLinks.js';
import { isOverLimit } from './_lib/store.js';
import { clientAddress, getJsonBody, isProduction, sendJson } from './_lib/http.js';

const TEMPORARY_EMAIL = 'Temporary email addresses are not accepted. Use your work or personal email.';
const clean = (value, max) => (typeof value === 'string' ? value.trim().slice(0, max) : '');
const secret = process.env.RECAPTCHA_SECRET_KEY || (isProduction ? '' : TEST_SECRET_KEY);

async function passedCaptcha(token, address) {
  const reply = await fetch('https://www.google.com/recaptcha/api/siteverify', {
    method: 'POST',
    body: new URLSearchParams({ secret, response: token, ...(address !== 'local' && { remoteip: address }) }),
    signal: AbortSignal.timeout(8000),
  });
  return (await reply.json()).success === true;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return sendJson(res, 405, { error: 'Method not allowed.' });
  const unavailable = 'Brochures are not available right now. Please email sales@mithson.com.';
  if (!secret || !isSupabaseConfigured) {
    console.error('[brochure] reCAPTCHA or Supabase is not configured');
    return sendJson(res, 503, { error: unavailable });
  }

  let body;
  try {
    body = await getJsonBody(req);
  } catch {
    return sendJson(res, 400, { error: 'Invalid request.' });
  }
  if (!body || typeof body !== 'object') return sendJson(res, 400, { error: 'Invalid request.' });

  // Honeypot field filled by bots only
  if (body.website) return sendJson(res, 200, { ok: true, files: [] });

  const data = {
    name: clean(body.name, 100),
    email: clean(body.email, 160),
    phone: clean(body.phone, 30),
    company: clean(body.company, 160),
    requirement: clean(body.requirement, 2000),
  };
  const errors = brochureErrors(data);
  if (!errors.email && await isTemporaryEmail(data.email)) errors.email = TEMPORARY_EMAIL;
  if (!errors.phone && await isPublicNumber(data.phone)) errors.phone = 'Temporary phone numbers are not accepted. Use your own number, or email sales@mithson.com.';
  if (Object.keys(errors).length) return sendJson(res, 400, { error: 'Check the highlighted fields.', fields: errors });

  const address = clientAddress(req);
  try {
    if (await isOverLimit('brochure', address, BROCHURE_RATE_LIMIT)) {
      return sendJson(res, 429, { error: 'Too many attempts. Please try again later or email sales@mithson.com.' });
    }
  } catch (err) {
    console.error('[brochure] limit check failed', err);
  }

  const token = clean(body.captcha, 4000);
  try {
    if (!token || !(await passedCaptcha(token, address))) {
      return sendJson(res, 400, { error: 'Please tick "I’m not a robot" and send again.' });
    }
  } catch (err) {
    console.error('[brochure] captcha check failed', err);
    return sendJson(res, 502, { error: 'We could not check the reCAPTCHA. Please try again.' });
  }

  if (await hasUnsafeLink(body)) return sendJson(res, 400, { error: UNSAFE_LINK });
  if (await isNewTemporaryDomain(data.email)) {
    return sendJson(res, 400, { error: 'Check the highlighted fields.', fields: { email: TEMPORARY_EMAIL } });
  }

  const lead = {
    id: randomUUID(),
    name: data.name,
    email: data.email,
    subject: 'Brochure request',
    message: [`Phone: ${data.phone}`, `Company: ${data.company || '-'}`, `Needs a sealing solution for: ${data.requirement || '-'}`].join('\n'),
  };

  // The request must reach the team one way or the other
  const results = await Promise.allSettled([
    saveEnquiry({ ...lead, files: [] }).then(() => true),
    sendEnquiryEmail({ ...lead, files: [] }),
  ]);
  results.filter((r) => r.status === 'rejected').forEach((r) => console.error('[brochure] record failed', r.reason));
  const [saved, emailed] = results.map((r) => r.status === 'fulfilled' && Boolean(r.value));
  console.log(`[brochure] request recorded: saved in Supabase: ${saved ? 'yes' : 'NO'}, emailed: ${emailed ? 'yes' : 'NO'}`);
  if (isProduction && !saved && !emailed) return sendJson(res, 502, { error: unavailable });

  try {
    const files = await brochureLinks(600);
    if (!files.length) throw new Error('The "brochures" bucket has no PDF');
    return sendJson(res, 201, { ok: true, files });
  } catch (err) {
    console.error('[brochure] could not get the brochures', err);
    return sendJson(res, 502, { error: unavailable });
  }
}
