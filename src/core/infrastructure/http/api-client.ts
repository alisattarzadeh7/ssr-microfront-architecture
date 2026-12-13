import axios from 'axios';
import requestInterceptor from './requestInterceptor';
import responseInterceptor from './response-interceptor/responseInterceptor';
import errorResponseInterceptor from './response-interceptor/errorResponseInterceptor';

const apiClient = axios.create({
  baseURL: import.meta.env.PUBLIC_API_URL ?? 'http://localhost:4101/api',
  timeout: 15_000,
});
apiClient.interceptors.request.use(requestInterceptor);
apiClient.interceptors.response.use(responseInterceptor, errorResponseInterceptor);

export default apiClient;
