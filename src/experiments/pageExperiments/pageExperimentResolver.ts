import type { PageExperimentConfig } from './types';

export const normalizePathname = (pathname: string) => {
  const normalizedPathname = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return normalizedPathname.length > 1
    ? normalizedPathname.replace(/\/+$/, '')
    : normalizedPathname;
};

export const shouldEvaluatePageExperiment = (url: URL, experiment: PageExperimentConfig) =>
  experiment.isEligible(new URL(url));

export const getPageExperimentUrl = (
  url: URL,
  variant: unknown,
  experiment: PageExperimentConfig,
) => {
  const resolvedUrl = new URL(url);

  if (!shouldEvaluatePageExperiment(resolvedUrl, experiment)) return resolvedUrl;

  const transformer = experiment.variantTransformers[String(variant)];

  return transformer ? transformer(resolvedUrl) : resolvedUrl;
};
