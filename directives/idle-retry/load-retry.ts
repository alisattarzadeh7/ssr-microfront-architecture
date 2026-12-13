import type { ClientDirective } from 'astro';
import loadDirective from 'astro/client/load.js';
import { retryLoad } from './retry-load.ts';

const loadRetry: ClientDirective = (load, options, element) =>
  loadDirective(() => retryLoad(load), options, element);

export default loadRetry;
