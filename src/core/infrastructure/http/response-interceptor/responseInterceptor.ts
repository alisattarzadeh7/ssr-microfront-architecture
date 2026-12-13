import type { AxiosResponse } from 'axios';

const responseInterceptor = (response: AxiosResponse) => response;
export default responseInterceptor;
