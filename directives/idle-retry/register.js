export default () => ({
  name: 'client:idle-retry',
  hooks: {
    'astro:config:setup': ({ addClientDirective, injectScript }) => {
      for (const name of ['idle-retry', 'load-retry', 'visible-retry']) {
        addClientDirective({
          name,
          entrypoint: `./directives/idle-retry/${name}.ts`,
        });
      }
      injectScript('before-hydration', "import '@/integrations/module-import-retry.ts';");
      injectScript('before-hydration', "import '@/integrations/react-client-only-retry.ts';");
    },
  },
});
