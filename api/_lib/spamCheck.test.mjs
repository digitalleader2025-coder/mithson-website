import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spamCheck } from './spamCheck.js';

const req = { headers: {}, socket: {} };
let googleSays = true;
globalThis.fetch = async (url) => {
  if (String(url).includes('siteverify')) return { ok: true, json: async () => ({ success: googleSays }) };
  if (String(url).includes('number-list')) return { ok: true, text: async () => '{}' };
  if (String(url).includes('blocklist')) return { ok: true, text: async () => 'mailinator.com\n' };
  return { ok: true, json: async () => ({ disposable: false }), text: async () => '' };
};
const good = { email: 'buyer@mithson.com', phone: '+91 98400 12345' };

test('a temporary email is refused', async () => {
  const refused = await spamCheck(req, { captcha: 'x' }, { ...good, email: 'a@mailinator.com' });
  assert.equal(refused.status, 400);
  assert.ok(refused.body.fields.email);
});

test('a public SMS number is refused', async () => {
  const refused = await spamCheck(req, { captcha: 'x' }, { ...good, phone: '+1 332 261 9217' });
  assert.ok(refused.body.fields.phone);
});

test('no reCAPTCHA tick is refused', async () => {
  assert.equal((await spamCheck(req, {}, good)).status, 400);
});

test('a failed reCAPTCHA is refused', async () => {
  googleSays = false;
  assert.equal((await spamCheck(req, { captcha: 'x' }, good)).status, 400);
  googleSays = true;
});

test('a real person passes, with or without a phone number', async () => {
  assert.equal(await spamCheck(req, { captcha: 'x' }, good), null);
  assert.equal(await spamCheck(req, { captcha: 'x' }, { email: good.email, phone: '' }), null);
});
