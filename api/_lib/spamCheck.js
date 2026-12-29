// The checks every public form shares: throwaway email, public SMS number and the reCAPTCHA tick.
import { TEST_SECRET_KEY } from '../../src/content/brochureRequest.js';
import { isNewTemporaryDomain, isPublicNumber, isTemporaryEmail } from './temporaryContacts.js';
import { clientAddress, isProduction } from './http.js';
import { UNSAFE_LINK, hasUnsafeLink } from './unsafeLinks.js';

const TEMPORARY_EMAIL = 'Temporary email addresses are not accepted. Use your work or personal email.';
const TEMPORARY_PHONE = 'Temporary phone numbers are not accepted. Use your own number, or email sales@mithson.com.';
export const CAPTCHA_FAILED = 'Please tick "I’m not a robot" and send again.';

const fieldProblem = (fields) => ({ status: 400, body: { error: 'Check the highlighted fields.', fields } });

/** Returns null when the sender is fine, or { status, body } to send back. `phone` may be empty. */
export async function spamCheck(req, body, { email, phone }) {
  const fields = {};
  if (await isTemporaryEmail(email)) fields.email = TEMPORARY_EMAIL;
  if (phone && await isPublicNumber(phone)) fields.phone = TEMPORARY_PHONE;
  if (Object.keys(fields).length) return fieldProblem(fields);

  const secret = process.env.RECAPTCHA_SECRET_KEY || (isProduction ? '' : TEST_SECRET_KEY);
  if (!secret) {
    // a missing key must not stop real enquiries reaching the team
    console.error('[spam-check] RECAPTCHA_SECRET_KEY is not set, so the reCAPTCHA is skipped');
  } else {
    const token = typeof body.captcha === 'string' ? body.captcha.slice(0, 4000) : '';
    if (!token) return { status: 400, body: { error: CAPTCHA_FAILED } };
    const address = clientAddress(req);
    try {
      const reply = await fetch('https://www.google.com/recaptcha/api/siteverify', {
        method: 'POST',
        body: new URLSearchParams({ secret, response: token, ...(address !== 'local' && { remoteip: address }) }),
        signal: AbortSignal.timeout(8000),
      });
      if ((await reply.json()).success !== true) return { status: 400, body: { error: CAPTCHA_FAILED } };
    } catch (err) {
      console.error('[spam-check] captcha check failed', err.message);
      return { status: 502, body: { error: 'We could not check the reCAPTCHA. Please try again.' } };
    }
  }

  if (await hasUnsafeLink(body)) return { status: 400, body: { error: UNSAFE_LINK } };
  return (await isNewTemporaryDomain(email)) ? fieldProblem({ email: TEMPORARY_EMAIL }) : null;
}
