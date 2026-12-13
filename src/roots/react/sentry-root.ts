import '@/integrations/sentry/client.ts';
import { createRoot as createReactRoot, hydrateRoot as hydrateReactRoot } from 'react-dom/client';
import type { RootOptions } from 'react-dom/client';
import { captureException } from '@hydra-micro-front/utils';

const report: NonNullable<RootOptions['onUncaughtError']> = (error, info) => {
  captureException(error, { source: 'render', componentStack: info.componentStack });
};

export const createRoot: typeof createReactRoot = (container, options) =>
  createReactRoot(container, {
    onCaughtError: report,
    onUncaughtError: report,
    onRecoverableError: report,
    ...options,
  });

export const hydrateRoot: typeof hydrateReactRoot = (container, children, options) =>
  hydrateReactRoot(container, children, {
    onCaughtError: report,
    onUncaughtError: report,
    onRecoverableError: report,
    ...options,
  });
