import type { MiddlewareHandler } from 'astro';
import { getDemoSession } from '@/utils/getDemoSession';

const authMiddleware: MiddlewareHandler = (context, next) => {
  context.locals.signedIn = getDemoSession(context.request.headers.get('cookie'));
  return next();
};

export default authMiddleware;
