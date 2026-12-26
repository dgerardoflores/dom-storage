import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { createMemoryWebStorage } from '../web-storage.mjs';
import { getBrowserStorage } from '../browser.mjs';
const require = createRequire(import.meta.url);
const FileStorage = require('../lib/index.js');

test('memory implements Web Storage methods and named keys', () => {
  const storage = createMemoryWebStorage();
  storage.setItem('draft', 123);
  assert.equal(storage.getItem('draft'), '123');
  assert.equal(storage.draft, '123');
  assert.equal(storage.key(0), 'draft');
  storage.removeItem('draft');
  assert.equal(storage.length, 0);
  storage.example = 'value';
  storage.clear();
  assert.equal(storage.getItem('example'), null);
  assert.equal(createMemoryWebStorage().length, 0);
});
test('browser access rejects server-side use', () => {
  assert.throws(() => getBrowserStorage(), /SSR/);
});
test('CommonJS and ESM expose memory storage', () => {
  const cjs = require('@gerardofloresdev/dom-storage/web-storage');
  assert.equal(cjs.createMemoryWebStorage().length, 0);
});
test('file storage flushes and reopens', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'dom-storage-'));
  try {
    const path = join(dir, 'data.json');
    const storage = new FileStorage(path, { strict: true });
    storage.setItem('draft', 'example');
    await FileStorage.flushStorage(storage);
    assert.deepEqual(JSON.parse(await readFile(path, 'utf8')), { draft: 'example' });
    assert.equal(new FileStorage(path).getItem('draft'), 'example');
  } finally { await rm(dir, { recursive: true, force: true }); }
});
