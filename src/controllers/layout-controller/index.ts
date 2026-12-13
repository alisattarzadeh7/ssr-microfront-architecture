import config, { LayoutParts } from '@/controllers/layout-controller/layout.config.ts';

class LayoutController {
  private layoutConfig: Array<string> = [];

  constructor(private readonly url: URL) {
    const matchedRoutes = Object.keys(config)
      .filter((key) => this.url.pathname.startsWith(key))
      .sort((a, b) => a.length - b.length);
    const latestRoute = matchedRoutes[matchedRoutes.length - 1];
    this.layoutConfig = latestRoute ? config[latestRoute] : [];
  }

  has(partName: LayoutParts) {
    return this.layoutConfig.includes(partName);
  }
}

export default LayoutController;
