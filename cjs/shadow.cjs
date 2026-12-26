var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  createShadowStorage: () => createShadowStorage,
  disposeShadowStorage: () => disposeShadowStorage,
  getBrowserStorage: () => getBrowserStorage
});
module.exports = __toCommonJS(stdin_exports);
var import_storage_facade = require("./storage-facade.cjs");
const lifecycles = /* @__PURE__ */ new WeakMap();
const documents = /* @__PURE__ */ new WeakMap();
function createShadowStorage(options = {}) {
  const doc = options.document ?? globalThis.document;
  if (!doc?.documentElement) throw new Error("Shadow Storage requires a browser document.");
  const host = doc.createElement("div");
  host.hidden = true;
  host.setAttribute("aria-hidden", "true");
  host.style.setProperty("display", "none", "important");
  const root = host.attachShadow({ mode: "closed" });
  const nodes = /* @__PURE__ */ new Map();
  let active = true;
  function assertActive() {
    if (!active) throw new DOMException("Shadow Storage has been disposed.", "InvalidStateError");
  }
  const backend = {
    get size() {
      assertActive();
      return nodes.size;
    },
    keys() {
      assertActive();
      return nodes.keys();
    },
    has(key) {
      assertActive();
      return nodes.has(key);
    },
    get(key) {
      assertActive();
      return nodes.get(key)?.textContent ?? void 0;
    },
    set(key, value) {
      assertActive();
      let node = nodes.get(key);
      if (!node) {
        node = doc.createElement("span");
        node.setAttribute("data-key", key);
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
    clear() {
      assertActive();
      nodes.clear();
      root.replaceChildren();
    }
  };
  const storage = (0, import_storage_facade.createStorageFacade)(backend);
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
function disposeShadowStorage(storage) {
  const lifecycle = lifecycles.get(storage);
  if (!lifecycle) throw new TypeError("Expected a Shadow Storage instance.");
  lifecycle.dispose();
}
function getBrowserStorage(kind = "localStorage") {
  if (kind !== "localStorage" && kind !== "sessionStorage") {
    throw new TypeError("Expected localStorage or sessionStorage.");
  }
  const doc = globalThis.document;
  if (!doc?.documentElement) throw new Error("Shadow Storage requires a browser document.");
  let areas = documents.get(doc);
  if (!areas) {
    areas = /* @__PURE__ */ new Map();
    documents.set(doc, areas);
  }
  let storage = areas.get(kind);
  if (!storage || !lifecycles.get(storage).isActive()) {
    storage = createShadowStorage({ document: doc });
    areas.set(kind, storage);
  }
  return storage;
}
