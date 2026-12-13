import { defineAsyncComponent, defineComponent, h, type AsyncComponentOptions } from 'vue';

const LoadingComponent = defineComponent(() => () => h('p', 'Loading…'));
const ErrorComponent = defineComponent(() => () => h('p', { role: 'alert' }, 'Unable to load component'));

const lazyLoad = (source: AsyncComponentOptions) => defineAsyncComponent({
  loadingComponent: LoadingComponent,
  errorComponent: ErrorComponent,
  ...source,
});

export default lazyLoad;
