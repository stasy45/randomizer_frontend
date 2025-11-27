import axios, { AxiosError, AxiosInstance, AxiosRequestConfig, AxiosResponse, CreateAxiosDefaults } from 'axios';

export enum StatusCode {
  BadRequest = 400,
  Unauthorized = 401,
  Forbidden = 403,
  NotFound = 404,
  RequestEntityTooLarge = 413,
  InternalServerError = 500,
  BadGateway = 502,
  ServiceUnavailable = 503,
  GatewayTimeout = 504
}

const headers: Readonly<Record<string, string | boolean>> = {
  Accept: 'application/json',
  'Content-Type': 'application/json; charset=utf-8',
  'Access-Control-Allow-Credentials': true,
  'X-Requested-With': 'XMLHttpRequest',
};

class HTTPClient {
  private readonly http: AxiosInstance | null = null;
  // @ts-ignore
  private readonly baseURL: string | undefined;

  constructor(config: CreateAxiosDefaults<any>) {
    this.baseURL = config.baseURL;

    this.http = axios.create(config);

  }


  post<T = any, RT = T, R = AxiosResponse<RT>>(
    url: string,
    data?: T,
    config?: AxiosRequestConfig
  ): Promise<R> {
    // @ts-ignore
    return this.http.post<T, R>(url, data, config);
  }

  public handleServerError(handleError: (error: AxiosError<any>) => Promise<AxiosError>) {
    // @ts-ignore
    this.http.interceptors.response.use(
      response => response,
      error => handleError(error)
    );
  }
}

export const http = new HTTPClient({
  baseURL: '/api',
  withCredentials: true,
  headers,
});
