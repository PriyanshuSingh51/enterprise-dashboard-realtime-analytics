import { Middleware } from '@reduxjs/toolkit';

export const loggerMiddleware: Middleware = () => (next) => (action) => {
  const start = performance.now();
  const result = next(action);
  const end = performance.now();
  if (import.meta.env.DEV) {
    console.debug(`[action] took ${(end - start).toFixed(2)}ms`);
  }
  return result;
};
