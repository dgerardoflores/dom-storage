export { getNativeBrowserStorage } from './native.cjs';
export { createMemoryWebStorage } from './web-storage.cjs';
export declare function getBrowserStorage(kind?: 'localStorage' | 'sessionStorage'): Storage;
declare const BrowserStorage: {
  (kind?: 'localStorage' | 'sessionStorage' | null): Storage;
  new (kind?: 'localStorage' | 'sessionStorage' | null): Storage;
  create: typeof getBrowserStorage;
};
export default BrowserStorage;
