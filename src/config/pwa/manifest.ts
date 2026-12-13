import type { ManifestOptions } from 'vite-plugin-pwa';

const manifest: Partial<ManifestOptions> = {
  name: 'SSR Microfrontend Architecture',
  short_name: 'SSR Shell',
  description: 'Public SSR microfrontend composition example',
  background_color: '#ffffff',
  theme_color: '#214f91',
  dir: 'ltr',
  id: '/',
  lang: 'en',
  display: 'standalone',
  start_url: '/sample-one',
  icons: [],
};

export default manifest;
