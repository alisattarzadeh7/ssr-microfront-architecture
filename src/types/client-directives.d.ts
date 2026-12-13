import 'astro';

declare module 'astro' {
  interface AstroClientDirectives {
    'client:idle-retry'?: boolean | { timeout: number };
    'client:load-retry'?: boolean;
    'client:visible-retry'?: boolean | { rootMargin: string };
  }
}
