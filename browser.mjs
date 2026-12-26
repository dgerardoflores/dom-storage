import { getNativeBrowserStorage } from './native.mjs';
import { createMemoryWebStorage } from './web-storage.mjs';
export { getNativeBrowserStorage, createMemoryWebStorage };
export function getBrowserStorage(kind = 'localStorage') { return getNativeBrowserStorage(kind); }
function BrowserStorage(kind = 'localStorage') {
  return kind === null ? createMemoryWebStorage() : getBrowserStorage(kind);
}
BrowserStorage.create = BrowserStorage;
export default BrowserStorage;
