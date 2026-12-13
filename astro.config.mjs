import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import react from '@astrojs/react';
import vue from '@astrojs/vue';
import * as dotenv from 'dotenv';
import { VitePWA } from 'vite-plugin-pwa';
import pwaConfig from './src/config/pwa/pwa.plugin.js';

dotenv.config({ path: '.env', override: true });
dotenv.config({ path: `.env.${process.env.MODE}`, override: true });

export default defineConfig({
  integrations: [react(), vue({ appEntrypoint: './src/roots/vue/index.ts' })],
  server: { host: '0.0.0.0', port: 3333 },
  adapter: node({ mode: 'middleware' }),
  output: 'server',
  vite: { plugins: [VitePWA(pwaConfig)] },
});
