const errorResponseInterceptor = (error: unknown) => Promise.reject(error);
export default errorResponseInterceptor;
