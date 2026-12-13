import Fastify from 'fastify';
import fastifyMiddie from '@fastify/middie';
import fastifyStatic from '@fastify/static';
import { fileURLToPath } from 'node:url';
import LoadObserver from './loadObserver.mjs';
import * as dotenv from 'dotenv';

dotenv.config({ path: '.env', override: true });
dotenv.config({ path: `.env.${process.env.MODE}`, override: true });
const { handler: ssrHandler } = await import('../dist/server/entry.mjs');
const loadObserver = new LoadObserver();

export async function createServer() {
  const app = Fastify({
    connectionTimeout: 10_000,
    pluginTimeout: 10_000,
    requestTimeout: 15_000,
    logger: true,
    trustProxy: true,
  });

  app.addHook('onRequest', async (req, reply) => {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname !== '/' && url.pathname.endsWith('/')) {
      url.pathname = url.pathname.slice(0, -1);
      return reply.redirect(`${url.pathname}${url.search}`, 308);
    }
  });

  await loadObserver.register(app);
  await app.register(fastifyStatic, {
    root: fileURLToPath(new URL('../dist/client', import.meta.url)),
  }).register(fastifyMiddie);

  app.setNotFoundHandler(async (req, reply) => {
    loadObserver.htmlRequested(req);
    req.startTime = new Date();
    await ssrHandler(req.raw, reply.raw);
    loadObserver.htmlResponded(req);
  });

  await app.listen({ port: process.env.MODE === 'development' ? 3333 : 80, host: '0.0.0.0' });
}

createServer();
