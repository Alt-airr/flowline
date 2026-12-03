export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000';

export const API_V1_PREFIX = '/api/v1';

export const DEFAULT_PAGE_SIZE = 50;

export const REQUEST_TIMEOUT_MS = 15_000;

export const DEFAULT_LOCALE = 'en';

export const SUPPORTED_LOCALES = ['en', 'ru'] as const;

export const QUERY_STALE_TIME_MS = 30_000;
