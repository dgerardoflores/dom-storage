# Migration / Migración

The 3.x Storagera release combines storage and reactive APIs. The proposed split places browser access, in-memory Web Storage and Node file storage in DOM Storage 3.x. Storagera 4.x provides standalone reactive state.

La versión 3.x de Storagera combina almacenamiento y reactividad. DOM Storage 3.x reúne el acceso al navegador, Web Storage en memoria y archivos de Node. Storagera 4.x ofrece estado reactivo independiente.

| Previous API | New API |
| --- | --- |
| `getNativeBrowserStorage`, `getBrowserStorage` | `@gerardofloresdev/dom-storage/native` or `/browser` |
| `createMemoryWebStorage` | `@gerardofloresdev/dom-storage/web-storage` |
| Node file constructor | `@gerardofloresdev/dom-storage` |
| `createStorageStore(storage, key)` | Create a `createReactiveStore` and explicitly read/write the storage backend in application code. |
| `useStorageValue` | `useReactiveValue` |
| `injectStorageSignal`, `createStorageSignal` | `injectReactiveSignal`, `createReactiveSignal` |

Reactive stores do not persist automatically. Decide how to load values, handle write errors and synchronize tabs in the application. Existing 3.x consumers can remain on their installed version until ready to migrate.

Los stores reactivos requieren que la aplicación gestione la carga, los errores de escritura y la sincronización entre pestañas. Las aplicaciones existentes pueden permanecer en 3.x hasta completar la migración.
