export { createShadowStorage, disposeShadowStorage, getBrowserStorage } from './shadow.cjs';
declare const BrowserStorage: {
  (kind?: 'localStorage' | 'sessionStorage' | null): Storage;
  new (kind?: 'localStorage' | 'sessionStorage' | null): Storage;
  create: (kind?: 'localStorage' | 'sessionStorage' | null) => Storage;
};
export default BrowserStorage;
