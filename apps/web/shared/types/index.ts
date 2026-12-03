export interface IPage<T> {
  items: T[];
  total: number;
  limit: number;
  offset: number;
}

export interface IPageParams {
  limit?: number;
  offset?: number;
}

export interface IApiErrorBody {
  error: {
    code: string;
    message: string;
    details: Record<string, unknown>;
  };
}

export type TRequestMethod = 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
