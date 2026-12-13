import routes from '../config/routes.config';

const registerViteProxies = () => {
  const proxies: Record<string, { target: string; changeOrigin: boolean }> = {};
  if (process.env.MODE === 'development') {
    for (const [appName, upstream] of Object.entries(routes)) {
      proxies[`/${appName}-assets`] = { target: new URL(upstream).origin, changeOrigin: true };
    }
  }
  return proxies;
};

export default registerViteProxies;
