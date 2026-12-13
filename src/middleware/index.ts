import authMiddleware from './auth.middleware';

export const onRequest = authMiddleware;
