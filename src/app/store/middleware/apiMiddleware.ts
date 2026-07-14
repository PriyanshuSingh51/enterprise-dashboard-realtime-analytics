import { Middleware } from '@reduxjs/toolkit';

/**
 * Generic API middleware placeholder for centralized request logging,
 * auth token injection, and global error handling.
 */
export const apiMiddleware: Middleware = (_store) => (next) => (action) => {
  if (import.meta.env.DEV && typeof action === 'object' && action !== null && 'type' in action) {
    console.debug('[dispatch]', (action as { type: string }).type);
  }
  return next(action);
};
