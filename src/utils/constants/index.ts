export const APP_NAME = 'Enterprise Dashboard';

export const ROUTES = {
  HOME: '/',
  LOGIN: '/auth/login',
  ANALYTICS: '/analytics',
  SETTINGS: '/settings'
} as const;

export const WS_RECONNECT_MAX_ATTEMPTS = 5;
export const DEFAULT_DEBOUNCE_MS = 300;
