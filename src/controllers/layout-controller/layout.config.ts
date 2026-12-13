import RouteRegistry from '@/constants/RouteRegistry';

export enum LayoutParts {
  HEADER = 'main-header',
  FOOTER = 'main-footer',
}

const config: Record<string, LayoutParts[]> = {
  [RouteRegistry.sampleOne.root]: [LayoutParts.HEADER, LayoutParts.FOOTER],
  [RouteRegistry.sampleTwo.root]: [LayoutParts.HEADER, LayoutParts.FOOTER],
};

export default config;
