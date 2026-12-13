import type { IStorage } from './index.ts';

class LocalStorage implements IStorage {
  private keys = ['AUTH_REFRESH_TOKEN', 'alohomoraId', 'sessionId', 'user'] as const;

  save(key: (typeof this.keys)[number], value: any) {
    let val = value;
    if (typeof value === 'object') val = JSON.stringify(value);
    localStorage.setItem(key, val);
  }

  remove(key: (typeof this.keys)[number]) {
    localStorage.removeItem(key);
  }

  get(key: (typeof this.keys)[number]) {
    return localStorage.getItem(key);
  }
}

export default LocalStorage;
