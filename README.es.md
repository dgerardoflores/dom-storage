<div align="center">
  <p><a href="https://github.com/dgerardoflores/dom-storage/blob/main/README.md">English</a> · Español</p>
  <h1>DOM Storage</h1>
  <p>Acceso a Web Storage y almacenamiento compatible para navegadores y Node.js.</p>
</div>

## Instalación

El nombre del paquete se conserva para el nuevo proyecto. La versión 3.x está preparada en este repositorio y aún no se ha publicado en npm.

```sh
npm install @gerardofloresdev/dom-storage@^3
```

## Navegador

```js
import { getBrowserStorage } from '@gerardofloresdev/dom-storage/browser';

const storage = getBrowserStorage('localStorage'); // o sessionStorage
storage.setItem('draft', 'Ejemplo');
console.log(storage.getItem('draft')); // Ejemplo
```

Accede al almacenamiento desde el cliente. El navegador puede bloquearlo o imponer cuotas.

## Web Storage en memoria

```js
import { createMemoryWebStorage } from '@gerardofloresdev/dom-storage/web-storage';

const storage = createMemoryWebStorage();
storage.setItem('draft', 'Ejemplo');
```

Cada instancia guarda sus datos en memoria. Los datos se pierden al recargar.

## Archivos en Node.js

```js
const Storage = require('@gerardofloresdev/dom-storage');

async function save() {
  const storage = new Storage('./data.json', { strict: true });
  storage.setItem('draft', 'Ejemplo');
  await Storage.flushStorage(storage);
}
```

Las rutas relativas parten del directorio de trabajo. Las escrituras entre procesos no se coordinan. Los datos no se cifran.

## Desarrollo

```sh
pnpm install
pnpm run build
pnpm test
```

## Licencia

MIT o Apache-2.0. Implementación original de AJ ONeal. Consulta [LICENSE](LICENSE) para los términos de Apache-2.0.

[Migration / Migración](docs/migration.md)
