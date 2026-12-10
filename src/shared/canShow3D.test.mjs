// node --test src/shared/canShow3D.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { canShow3D } from './canShow3D.js';

test('fast connections get 3D', () => {
  assert.equal(canShow3D({ effectiveType: '4g', downlink: 10 }), true);
  assert.equal(canShow3D(undefined, 900), true);
});

test('slow connections and data saver get the picture', () => {
  assert.equal(canShow3D({ effectiveType: '3g', downlink: 1.5 }), false);
  assert.equal(canShow3D({ effectiveType: '4g', downlink: 1.2 }), false);
  assert.equal(canShow3D({ effectiveType: '4g', downlink: 10, saveData: true }), false);
  assert.equal(canShow3D(undefined, 6000), false);
});
