// node --test api/_lib/brochure.test.mjs  (made-up Supabase address and a stand-in network: nothing is saved or emailed)
import test from 'node:test';
import assert from 'node:assert/strict';

process.env.SUPABASE_URL = 'http://supabase.invalid';
process.env.SUPABASE_SECRET_KEY = 'test-only';
const { default: handler } = await import('../brochure.js');

const reply = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json' } });

const good = { name: 'Test Person', email: 'test@mithson.com', phone: '+91 98765 43210', captcha: 'x' };

async function send(body, success = true, stored = ['company.pdf', 'oil-and-gas.pdf', 'notes.txt']) {
  const original = globalThis.fetch;
  globalThis.fetch = async (input) => {
    const url = String(input.url ?? input);
    if (url.includes('disposable_email_blocklist')) return new Response('listed-throwaway.com\nother.net\n');
    if (url.includes('number-list.json')) return reply({ '4612345678': 'x', '919000000001': 'x' });
    if (url.includes('siteverify')) return reply({ success });
    if (url.includes('usercheck.com/domain/down.com')) return reply({}, 429);
    if (url.includes('usercheck.com/domain/')) return reply({ disposable: url.endsWith('/meetincome.com') });
    if (url.includes('/object/list/')) return reply(stored.map((name) => ({ name })));
    if (url.includes('/object/sign/')) return reply({ signedURL: '/object/sign/brochures/x?token=t' });
    return reply({}, 201);
  };
  const res = { headers: {}, setHeader() {}, end(text) { this.body = JSON.parse(text); } };
  try {
    await handler({ method: 'POST', body, headers: { 'x-forwarded-for': Math.random().toString() } }, res);
  } finally {
    globalThis.fetch = original;
  }
  return res;
}

test('a real request gets a short-lived link for each PDF, company and requirement optional', async () => {
  const res = await send(good);
  assert.equal(res.statusCode, 201);
  assert.deepEqual(res.body.files.map((f) => f.name), ['company.pdf', 'oil-and-gas.pdf']);
  assert.match(res.body.files[0].url, /token=/);
});

test('an empty brochure store gives a clear error, not an empty page', async () => {
  assert.equal((await send(good, true, [])).statusCode, 502);
});

test('a bot that fills the hidden field gets no brochure', async () => {
  assert.deepEqual((await send({ ...good, website: 'spam' })).body.files, []);
});

test('name, email and phone are mandatory', async () => {
  const res = await send({ captcha: 'x' });
  assert.deepEqual(Object.keys(res.body.fields).sort(), ['email', 'name', 'phone']);
});

test('temporary email addresses are rejected', async () => {
  for (const email of ['a@temp-mail.org', 'a@mailinator.com', 'a@10minutemail.com', 'a@yopmail.com']) {
    assert.match((await send({ ...good, email })).body.fields.email, /Temporary/, email);
  }
});

test('a new throwaway domain missing from the list is rejected by the live lookup', async () => {
  const res = await send({ ...good, email: 'a@meetincome.com' });
  assert.equal(res.statusCode, 400);
  assert.match(res.body.fields.email, /Temporary/);
});

test('if the lookup service is down, a customer still gets the brochures', async () => {
  assert.equal((await send({ ...good, email: 'a@down.com' })).statusCode, 201);
});

test('public SMS numbers are rejected with or without the country code', async () => {
  for (const phone of ['+91 74287 30894', '7428730894', '0044 7985 260404', '+1 (332) 261-9217']) {
    assert.match((await send({ ...good, phone })).body.fields.phone, /Temporary/, phone);
  }
});

test('addresses and numbers on the GitHub lists are rejected', async () => {
  for (const email of ['a@listed-throwaway.com', 'a@mail.listed-throwaway.com']) {
    assert.match((await send({ ...good, email })).body.fields.email, /Temporary/, email);
  }
  for (const phone of ['+46 12345678', '9000000001']) {
    assert.match((await send({ ...good, phone })).body.fields.phone, /Temporary/, phone);
  }
});

test('nonsense phone numbers are rejected', async () => {
  for (const phone of ['12345', '9999999999', 'call me', '+91 98765 43210 ext']) {
    assert.ok((await send({ ...good, phone })).body.fields.phone, phone);
  }
});

test('no brochure without a passed reCAPTCHA', async () => {
  assert.equal((await send({ ...good, captcha: '' })).statusCode, 400);
  assert.equal((await send(good, false)).statusCode, 400);
});
