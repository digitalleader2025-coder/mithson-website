// node --test api/_lib/verify.test.mjs  (stand-in network, made-up secret)
import test from 'node:test';
import assert from 'node:assert/strict';
import handler from '../verify.js';

async function send(body, cloudflare, secret = 'test-only') {
  const original = globalThis.fetch;
  globalThis.fetch = cloudflare ?? (async () => { throw new Error('should not be called'); });
  process.env.TURNSTILE_SECRET_KEY = secret;
  const res = { setHeader() {}, end(text) { this.body = JSON.parse(text); } };
  try {
    await handler({ method: 'POST', body, headers: {} }, res);
  } finally {
    globalThis.fetch = original;
  }
  return res;
}
const says = (success) => async () => ({ json: async () => ({ success, 'error-codes': ['invalid-input-response'] }) });

test('a token Cloudflare accepts lets the visitor in', async () => {
  assert.equal((await send({ token: 't' }, says(true))).body.ok, true);
});

test('a token Cloudflare refuses, or no token, does not', async () => {
  assert.equal((await send({ token: 't' }, says(false))).statusCode, 403);
  assert.equal((await send({})).statusCode, 400);
});

test('no secret, or Cloudflare unreachable, never locks customers out', async () => {
  assert.equal((await send({ token: 't' }, undefined, '')).body.ok, true);
  assert.equal((await send({ token: 't' })).body.ok, true);
});
