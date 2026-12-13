import type { ClientDirective } from 'astro';

export interface RetryImportRequest {
  load: Parameters<ClientDirective>[0];
  resolve: (hydrate: Awaited<ReturnType<RetryImportRequest['load']>>) => void;
  reject: (error: unknown) => void;
}

export async function retryLoad(load: Parameters<ClientDirective>[0]) {
  try {
    // The Vite-built bootstrap owns the Hydra import. Astro separately bundles
    // inline directives with esbuild, which cannot resolve its Node-only exports.
    return await new Promise<Awaited<ReturnType<typeof load>>>((resolve, reject) => {
      const request = new CustomEvent<RetryImportRequest>('shell:retry-import', {
        cancelable: true,
        detail: { load, resolve, reject },
      });
      if (document.dispatchEvent(request)) {
        reject(new Error('Shell import retry handler is not initialized'));
      }
    });
  } catch (error) {
    // The before-hydration Sentry client reports exhausted imports. Keep its
    // dependencies out of Astro's separately bundled inline directives.
    document.dispatchEvent(new CustomEvent('shell:module-load-failed', { detail: error }));
    // Keep SSR/fallback content and avoid a second unhandled rejection.
    return async () => {};
  }
}
