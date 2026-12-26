# Migration / Migración

DOM Storage 3.x is an ephemeral Shadow DOM implementation. Earlier releases used browser storage and Node file backends. Review persistence requirements before upgrading.

DOM Storage 3.x usa Shadow DOM temporal. Las versiones anteriores usaban almacenamiento del navegador y archivos de Node. Revisa los requisitos de persistencia antes de actualizar.

| API | 3.x behavior |
| --- | --- |
| `getBrowserStorage('localStorage')` | Document-scoped shadow area |
| `getBrowserStorage('sessionStorage')` | Separate document-scoped shadow area |
| `createShadowStorage()` | New independent shadow area |
| `disposeShadowStorage(storage)` | Removes the host and invalidates the instance |

Applications requiring persistence across reloads, cross-tab events or Node file storage must choose a separate backend. No automatic migration reads native browser storage.
