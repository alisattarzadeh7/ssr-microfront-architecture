import GrowthBookFactory from '../../config/GrowthBookFactory';
import type { GrowthBookAttributes } from '../../utils/getGrowthbookAttributes';
import { getPageExperimentUrl, shouldEvaluatePageExperiment } from './pageExperimentResolver';
import type { PageExperimentConfig } from './types';

export const resolveGrowthBookPageExperimentUrl = async ({
  url,
  experiment,
  attributes,
}: {
  url: URL;
  experiment: PageExperimentConfig;
  attributes: GrowthBookAttributes;
}) => {
  const pageUrl = new URL(url);

  if (!shouldEvaluatePageExperiment(pageUrl, experiment)) return pageUrl;

  const growthbook = await GrowthBookFactory.create(attributes);
  const variant = growthbook?.getFeatureValue(experiment.featureKey, experiment.defaultVariant);

  return getPageExperimentUrl(pageUrl, variant, experiment);
};
