import { test } from 'node:test';
import assert from 'node:assert/strict';
import { hasUnsafeLink, hostsIn } from './unsafeLinks.js';

let down = false;
globalThis.fetch = async (url) => {
  if (down) throw new Error('offline');
  const bad = new URL(url).searchParams.get('name') === 'bad-site.com';
  return { ok: true, json: async () => ({ Answer: [{ data: bad ? '0.0.0.0' : '142.250.206.174' }] }) };
};

test('links are found with or without https, on a new line and inside nested answers', () => {
  const body = { message: 'See\nbad-site.com/login or HTTPS://Good.example.org?x=1', application: { other: 'www.third.in' }, captcha: 'a.token.com' };
  assert.deepEqual(hostsIn(body), ['bad-site.com', 'good.example.org', 'www.third.in']);
});

test('ordinary engineering text has no links', () => {
  assert.deepEqual(hostsIn({ message: 'Shaft 25.4 mm, 3.5 MPa. Need PTFE seals.', name: 'A. Kumar' }), []);
});

test('a listed site is refused and a normal one passes', async () => {
  assert.equal(await hasUnsafeLink({ message: 'open http://bad-site.com' }), true);
  assert.equal(await hasUnsafeLink({ message: 'open http://good.com', email: 'a@mithson.com' }), false);
});

test('a message stuffed with links is refused', async () => {
  assert.equal(await hasUnsafeLink({ message: Array.from({ length: 11 }, (_, i) => `site${i}.com`).join(' ') }), true);
});

test('customers can still send when the lookup is down', async () => {
  down = true;
  assert.equal(await hasUnsafeLink({ message: 'http://bad-site.com' }), false);
});
