export interface ShadowStorageOptions { document?: Document }
export declare function createShadowStorage(options?: ShadowStorageOptions): Storage;
export declare function disposeShadowStorage(storage: Storage): void;
export declare function getBrowserStorage(kind?: 'localStorage' | 'sessionStorage'): Storage;
