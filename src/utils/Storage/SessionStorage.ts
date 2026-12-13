import type { IStorage } from './index.ts';

class SessionStorage implements IStorage {
  private keys = ['CLOSED_VPN_WARNING', 'BROWSER_TAB_ID', 'cr-igr-histories'] as const;

  save(key: (typeof this.keys)[number], value: string) {
    if (typeof window === 'undefined') return;
    let val = value;
    if (typeof value === 'object') val = JSON.stringify(value);
    sessionStorage.setItem(key, val);
  }

  remove(key: (typeof this.keys)[number]) {
    if (typeof window === 'undefined') return;
    sessionStorage.removeItem(key);
  }

  get(key: (typeof this.keys)[number]) {
    if (typeof window === 'undefined') return;
    return sessionStorage.getItem(key);
  }
}

export default SessionStorage;
