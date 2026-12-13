export type ApiResultType<T> = {
  result: T;
  success: boolean;
  error?: string;
};
