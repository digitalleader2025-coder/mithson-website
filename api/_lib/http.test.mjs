import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getJsonBody } from './http.js';
import { isOverLimit } from './store.js';
import enquiry from '../enquiry.js';

const post = (body, headers = {}) => ({ method: 'POST', headers: { host: 'mithson.com', ...headers }, body });
const reply = () => ({ setHeader() {}, end(text) { this.json = JSON.parse(text); } });

test('a normal form from our own page is read', async () => {
  assert.deepEqual(await getJsonBody(post({ a: 1 }, { origin: 'https://mithson.com' })), { a: 1 });
  assert.deepEqual(await getJsonBody(post('{"a":1}', { origin: 'https://www.mithson.com', 'x-forwarded-host': 'www.mithson.com' })), { a: 1 });
});

test('a form sent from another website is refused', async () => {
  await assert.rejects(getJsonBody(post({ a: 1 }, { origin: 'https://evil.example' })));
  await assert.rejects(getJsonBody(post({ a: 1 }, { origin: 'null' })));
});

test('a very large body is refused', async () => {
  await assert.rejects(getJsonBody(post({ a: 1 }, { 'content-length': '100001' })));
});

test('null, a list or broken JSON gets a 400 and never crashes the API', async () => {
  for (const bad of [null, 'null', '[]', '5', '{oops']) {
    const res = reply();
    await enquiry(post(bad), res);
    assert.equal(res.statusCode, 400, String(bad));
  }
});

test('attempts over the hourly limit are stopped, one address at a time', async () => {
  for (let i = 0; i < 3; i++) assert.equal(await isOverLimit('test', '1.1.1.1', 3), false);
  assert.equal(await isOverLimit('test', '1.1.1.1', 3), true);
  assert.equal(await isOverLimit('test', '2.2.2.2', 3), false);
});
