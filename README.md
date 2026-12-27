<div align="center">
  <img src="https://raw.githubusercontent.com/dgerardoflores/dom-storage/main/.github/dom-storage-logo.png" width="112" alt="DOM Storage logo">
  <p>English · <a href="https://github.com/dgerardoflores/dom-storage/blob/main/README.es.md">Español</a></p>
  <h1>DOM Storage</h1>
  <p>A temporary Web Storage-compatible API backed by a closed Shadow DOM.</p>
  <p>
    <a href="https://www.npmjs.com/package/@gerardofloresdev/dom-storage"><img src="https://img.shields.io/npm/v/%40gerardofloresdev%2Fdom-storage?style=flat-square" alt="npm version"></a>
    <a href="https://www.npmjs.com/package/@gerardofloresdev/dom-storage"><img src="https://img.shields.io/npm/dm/%40gerardofloresdev%2Fdom-storage?style=flat-square" alt="Monthly npm downloads"></a>
    <a href="https://github.com/dgerardoflores/dom-storage/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/dgerardoflores/dom-storage/ci.yml?branch=main&style=flat-square" alt="CI status"></a>
    <a href="https://github.com/dgerardoflores/dom-storage"><img src="https://img.shields.io/github/stars/dgerardoflores/dom-storage?style=flat-square" alt="GitHub stars"></a>
    <a href="https://github.com/dgerardoflores/dom-storage/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT%20OR%20Apache--2.0-blue?style=flat-square" alt="License"></a>
  </p>
  <p><a href="https://www.npmjs.com/package/@gerardofloresdev/dom-storage">npm</a> · <a href="https://github.com/dgerardoflores/dom-storage">GitHub</a> · <a href="https://github.com/dgerardoflores/dom-storage/blob/main/docs/compatibility.md">Compatibility</a></p>
</div>

## Installation

Requires a browser with Shadow DOM support.

**npm**

```sh
npm install @gerardofloresdev/dom-storage
```

**Yarn**

```sh
yarn add @gerardofloresdev/dom-storage
```

**pnpm**

```sh
pnpm add @gerardofloresdev/dom-storage
```

## Quick start

```js
import { getBrowserStorage } from '@gerardofloresdev/dom-storage';

const local = getBrowserStorage('localStorage');
const session = getBrowserStorage('sessionStorage');

local.setItem('draft', 'Example');
console.log(local.getItem('draft')); // Example
session.setItem('step', '2');
local.removeItem('draft');
```

The returned object supports `getItem`, `setItem`, `removeItem`, `clear`, `key`, `length` and named properties. The two areas are separate and shared by calls in the same document.

## Where the data lives

Values are text nodes inside a closed shadow root attached to a hidden element. The library keeps an index of keys and node references. It does not write to the browser's native `localStorage` or `sessionStorage`.

**Data is temporary.** Both areas are lost on page reload or navigation. They do not synchronize across tabs or frames and do not emit native `storage` events. The names identify separate areas within a document; they do not provide native persistence semantics.

**Shadow DOM is not a security boundary.** Scripts on the page can intercept APIs or inspect data. Do not use this library to protect credentials or secrets.

## Isolated instances

```js
import { createShadowStorage, disposeShadowStorage } from '@gerardofloresdev/dom-storage';

const storage = createShadowStorage();
storage.setItem('draft', 'Temporary');
disposeShadowStorage(storage);
```

Each instance has its own hidden host. Disposal removes the host and invalidates the instance. Create stores in the browser after a document exists.

## Development

```sh
pnpm install --frozen-lockfile
pnpm run build
pnpm test
pnpm exec playwright install chromium firefox webkit
pnpm run test:shadow
pnpm run test:browser
```

## License

MIT or Apache-2.0. See [LICENSE](https://github.com/dgerardoflores/dom-storage/blob/main/LICENSE) for Apache-2.0 terms and source attribution.
