import packageJson from '../../package.json';

if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  const production = import.meta.env.PROD;
  navigator.serviceWorker.register(production ? `/sw.js?v=${packageJson.version}` : '/dev-sw.js?dev-sw', {
    type: production ? 'classic' : 'module',
  }).catch(() => undefined);
}
