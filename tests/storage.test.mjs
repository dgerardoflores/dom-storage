import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { createShadowStorage, getBrowserStorage, disposeShadowStorage } from '../shadow.mjs';
const require = createRequire(import.meta.url);
test('browser APIs require a document', () => {
  assert.throws(() => createShadowStorage(), /browser document/);
  assert.throws(() => getBrowserStorage(), /browser document/);
  assert.throws(() => getBrowserStorage('invalid'), TypeError);
  assert.throws(() => disposeShadowStorage({}), TypeError);
});
test('CommonJS exposes the shadow API', () => {
  const api = require('@gerardofloresdev/dom-storage');
  assert.equal(typeof api.createShadowStorage, 'function');
  assert.throws(() => api.createShadowStorage(), /browser document/);
});
