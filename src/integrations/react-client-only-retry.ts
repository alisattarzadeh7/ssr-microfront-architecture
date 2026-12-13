import type { ClientDirective } from 'astro';
import { retryLoad } from '../../directives/idle-retry/retry-load.ts';

// client:only has compiler/SSR semantics that a custom directive cannot replace.
// Wrap its loader after registration, keeping Astro's directive and renderer hint.
if (typeof window !== 'undefined') {
  const wrapped = new WeakSet<ClientDirective>();
  const install = () => {
    const astro = (window as Window & { Astro?: Record<string, ClientDirective> }).Astro;
    const only = astro?.only;
    if (!astro || !only || wrapped.has(only)) return;

    const retryOnly: ClientDirective = (load, options, element) =>
      only(options.value === 'react' ? () => retryLoad(load) : load, options, element);
    wrapped.add(retryOnly);
    astro.only = retryOnly;
  };

  // A streamed page may register client:only after the first island. Astro also
  // emits this event whenever a later composed fragment registers the directive.
  window.addEventListener('astro:only', install);
  install();
}
