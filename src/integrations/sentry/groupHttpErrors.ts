import type { Event, EventHint } from '@sentry/browser';

type HttpFailure = {
  isAxiosError?: boolean;
  code?: string;
  message?: string;
  config?: { method?: string; url?: string; baseURL?: string };
  response?: { status?: number };
};

const NETWORK_CODES = new Set([
  'ERR_NETWORK',
  'ENOTFOUND',
  'EAI_AGAIN',
  'ECONNRESET',
  'ECONNREFUSED',
  'ENETUNREACH',
]);

function requestPath(config: HttpFailure['config']): string | undefined {
  if (!config?.url) return undefined;
  try {
    const path = new URL(config.url, config.baseURL || 'http://localhost').pathname;
    // Keep endpoint failures separate without making IDs or query values
    // create a new Sentry issue for each request.
    return path
      .replace(/\b[0-9a-f]{8}-[0-9a-f-]{27,}\b/gi, ':id')
      .replace(/\/[0-9]+(?=\/|$)/g, '/:id');
  } catch {
    return undefined;
  }
}

export function groupHttpErrors(event: Event, hint?: EventHint): Event {
  if (event.tags?.['error.operation'] === 'error-boundary') return event;

  const error = hint?.originalException as HttpFailure | undefined;
  if (!error || typeof error !== 'object' || error.isAxiosError !== true) return event;

  const status = error.response?.status;
  const timeout =
    error.code === 'ETIMEDOUT' ||
    (error.code === 'ECONNABORTED' && /timeout/i.test(error.message || ''));

  let category: string | undefined;
  if (timeout) {
    category = 'timeout';
    event.fingerprint = ['ssr-microfront-architecture', 'http', 'timeout'];
  } else if (!status && error.code && NETWORK_CODES.has(error.code)) {
    category = 'network';
    event.fingerprint = ['ssr-microfront-architecture', 'http', 'network'];
  } else if (typeof status === 'number' && status >= 500) {
    category = 'server-response';
    event.fingerprint = [
      'ssr-microfront-architecture',
      'http',
      'server-response',
      String(status),
      error.config?.method?.toUpperCase() || 'UNKNOWN',
      requestPath(error.config) || 'unknown-path',
    ];
  }

  if (category) {
    event.tags = { ...event.tags, 'error.category': `http.${category}` };
  }
  return event;
}
