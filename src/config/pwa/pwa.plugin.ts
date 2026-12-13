import manifest from './manifest.ts';
import { type VitePWAOptions } from 'vite-plugin-pwa';

const pwaConfig: Partial<VitePWAOptions> = {
  workbox: {
    clientsClaim: true,
    skipWaiting: true,
    cleanupOutdatedCaches: true,
  },
  injectRegister: null,
  srcDir: 'src/service-worker',
  manifest,
  strategies: 'injectManifest',
  filename: 'sw.ts',
  devOptions: {
    enabled: true,
    type: 'module',
  },
  scope: '/',
};

export default pwaConfig;
