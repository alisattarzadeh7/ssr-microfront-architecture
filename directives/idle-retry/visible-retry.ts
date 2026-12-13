import type { ClientDirective } from 'astro';
import visible from 'astro/client/visible.js';
import { retryLoad } from './retry-load.ts';

const visibleRetry: ClientDirective = (load, options, element) =>
  visible(() => retryLoad(load), options, element);

export default visibleRetry;
