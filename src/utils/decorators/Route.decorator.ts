type RouteMeta = { path: string };

export const routes: { target: any; methodName: string; meta: RouteMeta }[] = [];

export function Route(path: string) {
  return function (target: any, propertyKey: string) {
    routes.push({
      target,
      methodName: propertyKey,
      meta: { path },
    });
  };
}
