import { fileURLToPath } from 'node:url';

/** Keep Astro's hydration/streaming behavior and add React 19 root error callbacks. */
export default function sentry() {
  return {
    name: 'shell-sentry',
    hooks: {
      'astro:config:setup': ({ injectScript, updateConfig }) => {
        injectScript('before-hydration', "import '@/integrations/sentry/client.ts';");
        updateConfig({
          vite: {
            // Keep Astro's renderer out of prebundling so resolveId also runs in dev.
            optimizeDeps: { exclude: ['@astrojs/react/client.js'] },
            plugins: [
              {
                name: 'shell-sentry-react-roots',
                enforce: 'pre',
                resolveId(source, importer) {
                  if (
                    source === 'react-dom/client' &&
                    importer?.replaceAll('\\', '/').includes('/@astrojs/react/') &&
                    importer.split('?')[0].endsWith('/dist/client.js')
                  ) {
                    return fileURLToPath(new URL('../roots/react/sentry-root.ts', import.meta.url));
                  }
                },
              },
            ],
          },
        });
      },
    },
  };
}
