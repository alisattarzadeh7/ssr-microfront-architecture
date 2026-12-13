import MicroApp from './MicroApp.ts';
import routes from '@/config/routes.config.ts';

class MicroAppRegistry {
  readonly apps: Record<keyof typeof routes, MicroApp> = {} as Record<
    keyof typeof routes,
    MicroApp
  >;

  constructor() {
    Object.keys(routes).forEach((key) => {
      this.apps[key as keyof typeof routes] = new MicroApp(
        key,
        new URL(routes[key as keyof typeof routes] as string),
      );
    });
  }
}

const microAppRegistry = new MicroAppRegistry();

export default microAppRegistry;
