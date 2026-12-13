import type { App } from 'vue';
import { VueQueryPlugin } from '@tanstack/vue-query';
import { vueQueryPluginOptions } from './plugins/vue-query.plugin.ts';
import { i18n } from './plugins/i18n.plugin.ts';
import piniaPlugin from './plugins/pinia.plugin.ts';
import { motionPlugin, MotionPluginOptions } from './plugins/motion.plugin';
import { modalPlugin } from '@/roots/vue/plugins/modal.plugin.ts';
export default (app: App) => {
  app.use(VueQueryPlugin, vueQueryPluginOptions);
  app.use(i18n);
  app.use(motionPlugin, MotionPluginOptions);
  app.use(piniaPlugin);
  app.use(modalPlugin);
};
