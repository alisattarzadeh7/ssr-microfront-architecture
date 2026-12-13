import type { InternalAxiosRequestConfig } from 'axios';

const requestInterceptor = (request: InternalAxiosRequestConfig) => {
  request.headers.set('Accept', 'application/json');
  return request;
};

export default requestInterceptor;
