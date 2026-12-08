const configuredUrl = process.env.EXPO_PUBLIC_API_URL?.trim();

export const API_BASE_URL = configuredUrl?.replace(/\/+$/, '') ?? '';

export const API_TIMEOUT_MS = 20_000;

export const isValidApiUrl = Boolean(
  API_BASE_URL && !/:\/\/(localhost|127\.0\.0\.1)(?::|\/|$)/i.test(API_BASE_URL),
);

export function buildApiUrl(path = '') {
  return `${API_BASE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}
