<div align="center">
  <p>English · <a href="https://github.com/dgerardoflores/dom-storage/blob/main/README.es.md">Español</a></p>
  <h1>DOM Storage</h1>
  <p>Web Storage access and compatible storage backends for browsers and Node.js.</p>
</div>

## Install

The package name is retained for the new project. Version 3.x is prepared in this repository and has not been published to npm.

```sh
npm install @gerardofloresdev/dom-storage@^3
```

## Browser

```js
import { getBrowserStorage } from '@gerardofloresdev/dom-storage/browser';

const storage = getBrowserStorage('localStorage'); // or sessionStorage
storage.setItem('draft', 'Example');
console.log(storage.getItem('draft')); // Example
```

Access browser storage on the client. Browsers may block storage or enforce quotas.

## In-memory Web Storage

```js
import { createMemoryWebStorage } from '@gerardofloresdev/dom-storage/web-storage';

const storage = createMemoryWebStorage();
storage.setItem('draft', 'Example');
```

Each instance owns its data in memory. It does not persist across reloads.

## Node.js files

```js
const Storage = require('@gerardofloresdev/dom-storage');

async function save() {
  const storage = new Storage('./data.json', { strict: true });
  storage.setItem('draft', 'Example');
  await Storage.flushStorage(storage);
}
```

Relative paths resolve from the working directory. File writes are not coordinated across processes. Data is not encrypted.

## Development

```sh
pnpm install
pnpm run build
pnpm test
```

## License

MIT or Apache-2.0. Original implementation by AJ ONeal. See [LICENSE](LICENSE) for Apache-2.0 terms.

[Migration / Migración](docs/migration.md)
