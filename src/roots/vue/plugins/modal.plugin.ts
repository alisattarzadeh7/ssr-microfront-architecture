import type { App } from 'vue';

export const MODAL_MANAGERS_KEY = 'MODAL_MANAGERS';

export const modalManagers = {};

export const modalPlugin = {
  install: (app: App) => {
    app.provide(MODAL_MANAGERS_KEY, modalManagers);
  },
};
