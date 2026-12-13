import * as Sentry from '@sentry/browser';
import {
  captureException,
  initSentry,
  recordNavigationBreadcrumb,
  Success,
} from '@hydra-micro-front/utils';
import { version } from '../../../package.json';
import pubSub from '@/utils/pubSub.ts';
import { groupHttpErrors } from './groupHttpErrors.ts';

initSentry(Sentry, {
  appName: 'ssr-microfront-architecture',
  runtime: 'browser',
  dsn: import.meta.env.PUBLIC_SENTRY_DSN,
  environment: import.meta.env.MODE,
  release: version,
  platform: process.env.PLATFORM,
});

Sentry.addGlobalEventProcessor(groupHttpErrors);

document.addEventListener('shell:module-load-failed', (event) => {
  captureException((event as CustomEvent<unknown>).detail, {
    source: 'preload',
    operation: 'importWithRetry.exhausted',
  });
});

let previousPath = window.location.pathname;
const recordNavigation = (nextPath: string) => {
  recordNavigationBreadcrumb(previousPath, nextPath);
  previousPath = nextPath;
};
pubSub.subscribe('app:route-changed', async (data) => {
  recordNavigation(data.payload.to.path);
  return new Success(true);
});
document.addEventListener('astro:page-load', () => recordNavigation(window.location.pathname));
