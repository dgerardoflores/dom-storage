import { createShadowStorage, getBrowserStorage } from './shadow.mjs';
export { createShadowStorage, disposeShadowStorage, getBrowserStorage } from './shadow.mjs';
function BrowserStorage(kind = 'localStorage') {
  return kind === null ? createShadowStorage() : getBrowserStorage(kind);
}
BrowserStorage.create = BrowserStorage;
export default BrowserStorage;
