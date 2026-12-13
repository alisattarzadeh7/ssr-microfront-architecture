export type PageExperimentConfig = {
  id: string;
  featureKey: string;
  defaultVariant: string;
  isEligible: (url: URL) => boolean;
  variantTransformers: Record<string, (url: URL) => URL>;
};
