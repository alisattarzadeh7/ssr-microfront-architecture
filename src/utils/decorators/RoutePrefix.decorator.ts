type RoutePrefixMeta = { prefix: string };

export const routePrefixes: { target: any; meta: RoutePrefixMeta }[] = [];

export function RoutePrefix(prefix: string) {
  return function (target: any) {
    routePrefixes.push({
      target,
      meta: { prefix },
    });
  };
}
