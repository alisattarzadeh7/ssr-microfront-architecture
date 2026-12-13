import '@/integrations/sentry/server.ts';
import { defineMiddleware } from 'astro:middleware';
import { captureException } from '@hydra-micro-front/utils';

export default defineMiddleware(async (context, next) => {
  try {
    return await next();
  } catch (error) {
    captureException(error, {
      source: 'server',
      operation: 'astro.request',
      method: context.request.method,
      path: context.url.pathname,
    });
    throw error;
  }
});
