import { createRequire } from 'node:module';
import { version } from '../../../package.json';
import { initSentry } from '@hydra-micro-front/utils';
import { groupHttpErrors } from './groupHttpErrors.ts';
import type * as SentryNode from '@sentry/node';

// SDK v6's ESM build contains runtime require() calls in initialization and
// stack parsing. Use Node's native CommonJS loader in this server-only entry.
const { init, addGlobalEventProcessor } = createRequire(import.meta.url)(
  '@sentry/node',
) as typeof SentryNode;

initSentry(
  { init },
  {
    appName: 'ssr-microfront-architecture',
    runtime: 'server',
    dsn:
      process.env.SENTRY_DSN || process.env.PUBLIC_SENTRY_DSN || import.meta.env.PUBLIC_SENTRY_DSN,
    environment: process.env.MODE,
    release: version,
    platform: process.env.PLATFORM,
  },
);

addGlobalEventProcessor(groupHttpErrors);
