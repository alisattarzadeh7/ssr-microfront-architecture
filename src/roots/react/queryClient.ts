import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query';
import { captureException } from '@hydra-micro-front/utils';

const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error) => captureException(error, { source: 'query' }),
  }),
  mutationCache: new MutationCache({
    onError: (error) => captureException(error, { source: 'mutation' }),
  }),
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnWindowFocus: false,
    },
  },
});

export default queryClient;
