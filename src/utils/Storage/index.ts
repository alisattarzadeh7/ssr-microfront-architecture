import LocalStorage from './LocalStorage.ts';
import SessionStorage from './SessionStorage.ts';
import CookieStorage from './CookieStorage.ts';

export interface IStorage {
  save(key: string, value: unknown, options?: unknown): void;
  remove(key: string): void;
  get(key: string): string | null | undefined;
}

export const browserLocalStorage = new LocalStorage();
export const browserSessionStorage = new SessionStorage();
export const browserCookieStorage = new CookieStorage();
