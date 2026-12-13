import pino from 'pino';

const logger = pino({ name: process.env.OTEL_SERVICE_NAME ?? 'ssr-microfront-architecture' });

export function getServerLogger() {
  return logger;
}
