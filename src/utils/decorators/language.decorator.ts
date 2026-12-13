import getTypedCookiesHeader from '@/utils/getTypedCookiesHeader.ts';

export function Lang() {
  return function (target: Object, propertyKey: string | symbol, descriptor: PropertyDescriptor) {
    const originalMethod = descriptor.value;

    descriptor.value = function (...args: any[]) {
      if (args.length > 1) {
        const typedCookies = getTypedCookiesHeader(args[1].headers.get('cookie'));
        if (typedCookies?.language) args[0].searchParams.set('lang', typedCookies?.language);
      }
      return originalMethod.apply(this, args);
    };

    return descriptor;
  };
}
