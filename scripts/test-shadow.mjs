import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { chromium, firefox, webkit } from 'playwright';
const files = new Set(['shadow.mjs', 'storage-facade.mjs', 'browser.mjs', 'web-storage.mjs']);
const server = createServer(async (req, res) => {
  const path = new URL(req.url, 'http://localhost').pathname.slice(1);
  if (!path) { res.writeHead(200, { 'content-type': 'text/html' }).end('<!doctype html><title>Shadow Storage</title>'); return; }
  if (!files.has(path)) { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'content-type': 'text/javascript' }).end(await readFile(new URL('../' + path, import.meta.url)));
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const origin = 'http://127.0.0.1:' + server.address().port;
try {
  for (const engine of [chromium, firefox, webkit]) {
    const browser = await engine.launch();
    try {
      const page = await browser.newPage();
      await page.goto(origin);
      const result = await page.evaluate(async () => {
        const { getBrowserStorage, createShadowStorage, disposeShadowStorage } = await import('/shadow.mjs');
        const before = document.body.children.length;
        const local = getBrowserStorage('localStorage');
        const host = document.body.lastElementChild;
        const session = getBrowserStorage('sessionStorage');
        local.setItem('draft', '<img src=x onerror=alert(1)>');
        local.example = 'value';
        const isolated = createShadowStorage();
        isolated.setItem('draft', 'isolated');
        const result = {
          closed: host.shadowRoot === null, hidden: host.hidden,
          noLightText: !host.textContent.includes('<img'),
          same: local === getBrowserStorage('localStorage'),
          separate: session.getItem('draft') === null,
          independent: isolated.getItem('draft') === 'isolated',
          value: local.getItem('draft'), named: local.example,
          nativeUntouched: localStorage.getItem('draft') === null,
          attached: document.body.children.length > before
        };
        disposeShadowStorage(local);
        try { local.getItem('draft'); } catch (error) { result.disposed = error.name; }
        result.recreated = getBrowserStorage('localStorage').length === 0;
        disposeShadowStorage(isolated);
        getBrowserStorage('sessionStorage').clear();
        return result;
      });
      assert.deepEqual(result, {
        closed: true, hidden: true, noLightText: true, same: true, separate: true,
        independent: true, value: '<img src=x onerror=alert(1)>', named: 'value',
        nativeUntouched: true, attached: true, disposed: 'InvalidStateError', recreated: true
      });
      await page.evaluate(async () => {
        const { getBrowserStorage } = await import('/shadow.mjs');
        getBrowserStorage().setItem('reload-test', 'temporary');
      });
      await page.reload();
      assert.equal(await page.evaluate(async () => (await import('/shadow.mjs')).getBrowserStorage().getItem('reload-test')), null);
      console.log(engine.name() + ': closed shadow, isolation, disposal and reload verified');
    } finally { await browser.close(); }
  }
} finally { server.close(); }
