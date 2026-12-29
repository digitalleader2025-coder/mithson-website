// Rejects throwaway email addresses and the public "receive SMS online" phone numbers.
import MailChecker from 'mailchecker';
import { phoneDigits } from '../../src/content/brochureRequest.js';

// Listed on receive-smss.com on 8 December 2026.
// shortcut: a fixed copy that goes out of date as that site changes numbers; only an SMS code check (paid) stops them all.
const PUBLIC_NUMBERS = [
  '13322619217', '13322617138', '16463257236', '14692466072', '16464313060', '13322345077', '13322078878',
  '4915905452300', '4915905451565', '4915210947617', '4915211094215', '4915210899596', '358417987845', '358417980116',
  '447985260404', '447487588932', '447487588984', '447985618978', '447931082238', '447498579857',
  '4591605425', '4571445882', '4571549098', '4571601258', '4591439553', '4571383439',
  '34669968571', '34626687996', '34628152325', '34696845618',
  '380985371808', '380985371792', '380776192069', '380771924643', '380774192162', '380770192165',
  '917428730894', '917428723247', '385915392938', '385915291691', '353894039623', '541176093564',
  '393511182622', '33635033408', '559551583801', '2348153353131',
];

// Public lists on GitHub, read fresh twice a day so new entries arrive by themselves. Nothing about the visitor is sent.
const EMAIL_LIST = 'https://raw.githubusercontent.com/disposable-email-domains/disposable-email-domains/main/disposable_email_blocklist.conf';
const PHONE_LIST = 'https://raw.githubusercontent.com/iP1SMS/disposable-phone-numbers/master/number-list.json';
const KEEP_MS = 12 * 60 * 60 * 1000;
const cache = {};

// The lists stay plain text: turning 4 MB into objects takes more time than Cloudflare's free plan gives a request.
async function publicList(url) {
  if (cache[url]?.until > Date.now()) return cache[url].text;
  try {
    const reply = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!reply.ok) throw new Error(`HTTP ${reply.status}`);
    cache[url] = { text: `\n${await reply.text()}\n`, until: Date.now() + KEEP_MS };
  } catch (err) {
    // the older copy, or the built-in checks alone, still work
    console.error('[brochure] could not read a block list', err.message);
  }
  return cache[url]?.text ?? '';
}

/** Built-in package first, then the GitHub list (which also covers "anything.listed-domain.com"). */
export async function isTemporaryEmail(email) {
  const address = String(email).trim().toLowerCase();
  if (!MailChecker.isValid(address)) return true;
  const listed = await publicList(EMAIL_LIST);
  const parts = address.split('@').pop().split('.');
  return parts.slice(0, -1).some((_, i) => listed.includes(`\n${parts.slice(i).join('.')}\n`));
}

/** A live lookup for the new ones. Only the part after "@" is sent, never the person's address. */
export async function isNewTemporaryDomain(email) {
  const domain = String(email).trim().toLowerCase().split('@').pop();
  const key = process.env.USER_CHECK;
  try {
    const reply = await fetch(`https://api.usercheck.com/domain/${encodeURIComponent(domain)}`, {
      headers: key ? { Authorization: `Bearer ${key}` } : {},
      signal: AbortSignal.timeout(5000),
    });
    if (!reply.ok) throw new Error(`HTTP ${reply.status}`);
    return (await reply.json()).disposable === true;
  } catch (err) {
    // a real customer is not turned away because the lookup service is down
    console.error('[brochure] temporary email lookup failed', err.message);
    return false;
  }
}

/** Matches with or without the country code, and with a leading 00. */
export async function isPublicNumber(phone) {
  const digits = phoneDigits(phone).replace(/^0+/, '');
  if (PUBLIC_NUMBERS.some((n) => digits.endsWith(n) || (digits.length >= 10 && n.endsWith(digits)))) return true;
  // the list stores numbers with their country code; a bare 10-digit number is read as Indian
  const listed = await publicList(PHONE_LIST);
  return listed.includes(`"${digits}"`) || (digits.length === 10 && listed.includes(`"91${digits}"`));
}
