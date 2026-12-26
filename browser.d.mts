export { getNativeBrowserStorage } from './native.mjs';
export { createMemoryWebStorage } from './web-storage.mjs';
export declare function getBrowserStorage(kind?: 'localStorage' | 'sessionStorage'): Storage;
declare const BrowserStorage: {
  (kind?: 'localStorage' | 'sessionStorage' | null): Storage;
  new (kind?: 'localStorage' | 'sessionStorage' | null): Storage;
  create: typeof getBrowserStorage;
};
export default BrowserStorage;
