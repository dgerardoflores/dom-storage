export { createShadowStorage, disposeShadowStorage, getBrowserStorage } from './shadow.mjs';
declare const BrowserStorage: {
  (kind?: 'localStorage' | 'sessionStorage' | null): Storage;
  new (kind?: 'localStorage' | 'sessionStorage' | null): Storage;
  create: (kind?: 'localStorage' | 'sessionStorage' | null) => Storage;
};
export default BrowserStorage;
