import { API_BASE_URL, API_V1_PREFIX, REQUEST_TIMEOUT_MS } from '@/constants';
import type { IApiErrorBody, TRequestMethod } from '@/types';

export class HttpError extends Error {
  readonly status: number;
  readonly code: string;
  readonly details: Record<string, unknown>;

  constructor(status: number, code: string, message: string, details: Record<string, unknown>) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

interface IRequestOptions {
  method?: TRequestMethod;
  body?: unknown;
  query?: Record<string, string | number | boolean | undefined>;
  signal?: AbortSignal;
}

const buildUrl = (path: string, query?: IRequestOptions['query']): string => {
  const url = new URL(`${API_V1_PREFIX}${path}`, API_BASE_URL);

  if (query) {
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined) {
        url.searchParams.set(key, String(value));
      }
    });
  }

  return url.toString();
};

const parseError = async (response: Response): Promise<HttpError> => {
  try {
    const body = (await response.json()) as IApiErrorBody;
    return new HttpError(
      response.status,
      body.error?.code ?? 'unknown_error',
      body.error?.message ?? response.statusText,
      body.error?.details ?? {},
    );
  } catch {
    return new HttpError(response.status, 'unknown_error', response.statusText, {});
  }
};

export const http = async <TResponse>(
  path: string,
  { method = 'GET', body, query, signal }: IRequestOptions = {},
): Promise<TResponse> => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  signal?.addEventListener('abort', () => controller.abort(), { once: true });

  try {
    const response = await fetch(buildUrl(path, query), {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw await parseError(response);
    }

    if (response.status === 204) {
      return undefined as TResponse;
    }

    return (await response.json()) as TResponse;
  } finally {
    clearTimeout(timeoutId);
  }
};
