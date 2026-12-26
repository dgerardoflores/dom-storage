import { createStorageFacade } from './storage-facade.mjs';

const lifecycles = new WeakMap();
const documents = new WeakMap();

/** Create an isolated, document-lifetime Storage facade backed by a closed shadow root. */
export function createShadowStorage(options = {}) {
  const doc = options.document ?? globalThis.document;
  if (!doc?.documentElement) throw new Error('Shadow Storage requires a browser document.');
  const host = doc.createElement('div');
  host.hidden = true;
  host.setAttribute('aria-hidden', 'true');
  host.style.setProperty('display', 'none', 'important');
  const root = host.attachShadow({ mode: 'closed' });
  const nodes = new Map(); // Index keys to nodes; values live in the shadow tree.
  let active = true;
  function assertActive() {
    if (!active) throw new DOMException('Shadow Storage has been disposed.', 'InvalidStateError');
  }
  const backend = {
    get size() { assertActive(); return nodes.size; },
    keys() { assertActive(); return nodes.keys(); },
    has(key) { assertActive(); return nodes.has(key); },
    get(key) { assertActive(); return nodes.get(key)?.textContent ?? undefined; },
    set(key, value) {
      assertActive();
      let node = nodes.get(key);
      if (!node) {
        node = doc.createElement('span');
        node.setAttribute('data-key', key);
        nodes.set(key, node);
        root.appendChild(node);
      }
      node.textContent = value;
      return backend;
    },
    delete(key) {
      assertActive();
      const node = nodes.get(key);
      if (!node) return false;
      node.remove();
      return nodes.delete(key);
    },
    clear() { assertActive(); nodes.clear(); root.replaceChildren(); }
  };
  const storage = createStorageFacade(backend);
  (doc.body ?? doc.documentElement).appendChild(host);
  lifecycles.set(storage, {
    isActive: () => active,
    dispose() {
      if (!active) return;
      backend.clear();
      active = false;
      host.remove();
    }
  });
  return storage;
}

/** Dispose only stores created by createShadowStorage or getBrowserStorage. */
export function disposeShadowStorage(storage) {
  const lifecycle = lifecycles.get(storage);
  if (!lifecycle) throw new TypeError('Expected a Shadow Storage instance.');
  lifecycle.dispose();
}

/** Shared within this document only. Names identify separate ephemeral areas. */
export function getBrowserStorage(kind = 'localStorage') {
  if (kind !== 'localStorage' && kind !== 'sessionStorage') {
    throw new TypeError('Expected localStorage or sessionStorage.');
  }
  const doc = globalThis.document;
  if (!doc?.documentElement) throw new Error('Shadow Storage requires a browser document.');
  let areas = documents.get(doc);
  if (!areas) { areas = new Map(); documents.set(doc, areas); }
  let storage = areas.get(kind);
  if (!storage || !lifecycles.get(storage).isActive()) {
    storage = createShadowStorage({ document: doc });
    areas.set(kind, storage);
  }
  return storage;
}
