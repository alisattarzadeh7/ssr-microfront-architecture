import { routes } from '@/utils/decorators/Route.decorator.ts';
import { Failure, type Result, Success } from '@/utils/result.ts';
import { routePrefixes } from '@/utils/decorators/RoutePrefix.decorator.ts';

class MicroAppGateway {
  private routeMap = new Map<
    string,
    (...args: any) => Result<any, any> | Promise<Result<any, any>>
  >();

  constructor(private controllers: Array<any>) {
    for (const { target, methodName, meta } of routes) {
      const controller = this.controllers.find((s) => s instanceof target.constructor);
      if (controller) {
        const routePrefix = routePrefixes.find((r) => controller instanceof r.target);
        const key = `${routePrefix?.meta?.prefix ?? ''}` + meta.path;
        this.routeMap.set(key, controller[methodName].bind(controller));
      }
    }
  }

  async getResponse(fullUrl: URL, req?: Request) {
    const url = new URL(fullUrl);
    const matchedRoutes = Array.from(this.routeMap, ([key, value]) => ({ key, value }))
      .filter(({ key }) => url.pathname.startsWith(key))
      .sort((a, b) => a.key.length - b.key.length);
    const latestRoute = matchedRoutes[matchedRoutes.length - 1];
    const handler = latestRoute?.value;
    if (!handler)
      return new Failure(new Error(`No handler found for ${url.pathname} in any controller`));

    const res = await handler(url, req);
    if (res.isFailure) return res;
    return res;
  }
}

export default MicroAppGateway;
