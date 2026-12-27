<div align="center">
  <img src="https://raw.githubusercontent.com/dgerardoflores/dom-storage/main/.github/dom-storage-logo.png" width="112" alt="Logotipo de DOM Storage">
  <p><a href="https://github.com/dgerardoflores/dom-storage/blob/main/README.md">English</a> · Español</p>
  <h1>DOM Storage</h1>
  <p>API temporal compatible con Web Storage mediante un Shadow DOM cerrado.</p>
  <p>
    <a href="https://www.npmjs.com/package/@gerardofloresdev/dom-storage"><img src="https://img.shields.io/npm/v/%40gerardofloresdev%2Fdom-storage?style=flat-square" alt="Versión npm"></a>
    <a href="https://www.npmjs.com/package/@gerardofloresdev/dom-storage"><img src="https://img.shields.io/npm/dm/%40gerardofloresdev%2Fdom-storage?style=flat-square" alt="Descargas mensuales npm"></a>
    <a href="https://github.com/dgerardoflores/dom-storage/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/dgerardoflores/dom-storage/ci.yml?branch=main&style=flat-square" alt="Estado de CI"></a>
    <a href="https://github.com/dgerardoflores/dom-storage"><img src="https://img.shields.io/github/stars/dgerardoflores/dom-storage?style=flat-square" alt="Estrellas GitHub"></a>
    <a href="https://github.com/dgerardoflores/dom-storage/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT%20OR%20Apache--2.0-blue?style=flat-square" alt="Licencia"></a>
  </p>
  <p><a href="https://www.npmjs.com/package/@gerardofloresdev/dom-storage">npm</a> · <a href="https://github.com/dgerardoflores/dom-storage">GitHub</a> · <a href="https://github.com/dgerardoflores/dom-storage/blob/main/docs/compatibility.md">Compatibilidad</a></p>
</div>

## Instalación

Requiere un navegador con Shadow DOM.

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

## Inicio rápido

```js
import { getBrowserStorage } from '@gerardofloresdev/dom-storage';

const local = getBrowserStorage('localStorage');
const session = getBrowserStorage('sessionStorage');

local.setItem('draft', 'Ejemplo');
console.log(local.getItem('draft')); // Ejemplo
session.setItem('step', '2');
local.removeItem('draft');
```

El objeto admite `getItem`, `setItem`, `removeItem`, `clear`, `key`, `length` y propiedades con nombre. Las dos áreas son independientes y se comparten entre llamadas del mismo documento.

## Dónde se guardan los datos

Los valores son nodos de texto dentro de una raíz Shadow DOM cerrada, asociada a un elemento oculto. La biblioteca mantiene un índice de claves y referencias a nodos. No escribe en `localStorage` ni en `sessionStorage` nativos.

**Los datos son temporales.** Ambas áreas se pierden al recargar o navegar a otra página. No se sincronizan entre pestañas o marcos y no emiten eventos `storage` nativos. Los nombres identifican áreas separadas dentro del documento y no ofrecen la persistencia nativa.

**Shadow DOM no es una barrera de seguridad.** Los scripts de la página pueden interceptar APIs o inspeccionar datos. No uses esta biblioteca para proteger credenciales o secretos.

## Instancias aisladas

```js
import { createShadowStorage, disposeShadowStorage } from '@gerardofloresdev/dom-storage';

const storage = createShadowStorage();
storage.setItem('draft', 'Temporal');
disposeShadowStorage(storage);
```

Cada instancia tiene su propio elemento oculto. Al liberar la instancia se elimina el elemento y deja de ser válida. Crea los almacenes en el navegador cuando exista el documento.

## Desarrollo

```sh
pnpm install --frozen-lockfile
pnpm run build
pnpm test
pnpm exec playwright install chromium firefox webkit
pnpm run test:shadow
pnpm run test:browser
```

## Licencia

MIT o Apache-2.0. Consulta [LICENSE](https://github.com/dgerardoflores/dom-storage/blob/main/LICENSE) para los términos de Apache-2.0 y la atribución del código.
