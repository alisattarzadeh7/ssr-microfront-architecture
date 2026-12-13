import { dehydrate, hydrate, QueryClient, type VueQueryPluginOptions } from '@tanstack/vue-query';
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
      retry: false,
    },
  },
});

let vueQueryState;
if (typeof window === 'undefined') {
  vueQueryState = { toJSON: () => dehydrate(queryClient) };
} else {
  hydrate(queryClient, vueQueryState);
}

export const vueQueryPluginOptions: VueQueryPluginOptions = {
  queryClient,
};
