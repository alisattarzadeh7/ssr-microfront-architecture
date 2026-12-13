import { importWithRetry } from '@/utils/importWithRetry';
import type { RetryImportRequest } from '../../directives/idle-retry/retry-load';

// Astro awaits this bootstrap before loading an island's component or renderer.
// Handle retries in the Vite bundle so the helper can use Hydra's public exports.
if (typeof document !== 'undefined') {
  document.addEventListener('shell:retry-import', (event) => {
    event.preventDefault();
    const { load, resolve, reject } = (event as CustomEvent<RetryImportRequest>).detail;
    void importWithRetry(load).then(resolve, reject);
  });
}
