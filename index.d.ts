declare class Storage {
  constructor(path?: string, options?: { strict?: boolean; ws?: string });
  readonly length: number;
  getItem(key: string): unknown;
  setItem(key: string, value: unknown): void;
  removeItem(key: string): void;
  key(index: number): string | null;
  clear(): void;
  static flushStorage(storage: Storage): Promise<void>;
}
export = Storage;
