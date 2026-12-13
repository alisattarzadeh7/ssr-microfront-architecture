import type { IStorage } from './index.ts';

import Cookies from 'js-cookie';

class CookieStorage implements IStorage {
  private keys = [
    'auth._token.local',
    'refresh_token',
    'AUTH_TOKEN_OPTIONS',
    'token_object',
    'user',
    'incoming_user',
    'app-info',
    'NAVIGATION_BAR_ACTIVE_TAB',
    'UNREAD_INBOX_COUNT',
    'refresh_token_expires_in',
  ] as const;

  save(key: (typeof this.keys)[number], value: unknown, options: Cookies.CookieAttributes) {
    let val: string;
    if (typeof value === 'object') {
      val = JSON.stringify(value);
    } else {
      val = String(value);
    }
    Cookies.set(key, val, options);
  }

  remove(key: (typeof this.keys)[number]) {
    Cookies.remove(key);
  }

  get(key: (typeof this.keys)[number]) {
    return Cookies.get(key);
  }
}

export default CookieStorage;
