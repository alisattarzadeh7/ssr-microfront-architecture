import type { ClientDirective } from 'astro';
import idle from 'astro/client/idle.js';
import { retryLoad } from './retry-load.ts';

// Retry Astro's component/renderer imports, before the component can execute.
// Keep hydration outside the retry loop so rendering failures never remount the island.
const idleRetry: ClientDirective = (load, options, element) => {
  idle(() => retryLoad(load), options, element);
};

export default idleRetry;
