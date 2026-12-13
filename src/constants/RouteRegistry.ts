import routes from '@/config/routes.config';

class RouteRegistry {
  readonly sampleOne = { root: '/sample-one' };
  readonly sampleTwo = { root: '/sample-two' };

  getAppRoute(url: URL): keyof typeof routes | undefined {
    if (url.pathname === this.sampleOne.root || url.pathname.startsWith(`${this.sampleOne.root}/`)) return 'sampleOne';
    if (url.pathname === this.sampleTwo.root || url.pathname.startsWith(`${this.sampleTwo.root}/`)) return 'sampleTwo';
    return undefined;
  }
}

export default new RouteRegistry();
