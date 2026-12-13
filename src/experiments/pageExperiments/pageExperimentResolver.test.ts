import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { getPageExperimentUrl, shouldEvaluatePageExperiment } from './pageExperimentResolver';
import type { PageExperimentConfig } from './types';

const makeExperiment = (overrides: Partial<PageExperimentConfig> = {}): PageExperimentConfig => ({
  id: 'sample-page-experiment',
  featureKey: 'Sample_PageExperiment',
  defaultVariant: 'Control',
  isEligible: (url) => url.hostname === 'localhost' && url.pathname === '/sample/page',
  variantTransformers: {
    Control: (url) => {
      const transformedUrl = new URL(url);
      transformedUrl.pathname = `${transformedUrl.pathname}--control`;
      return transformedUrl;
    },
    Treatment: (url) => {
      const transformedUrl = new URL(url);
      transformedUrl.pathname = `${transformedUrl.pathname}--treatment`;
      return transformedUrl;
    },
  },
  ...overrides,
});

describe('page experiment resolver', () => {
  it('delegates eligibility checks to the experiment config', () => {
    const experiment = makeExperiment();

    assert.equal(
      shouldEvaluatePageExperiment(new URL('http://localhost/sample/page'), experiment),
      true,
    );
    assert.equal(
      shouldEvaluatePageExperiment(new URL('https://example.com/sample/page'), experiment),
      false,
    );
    assert.equal(
      shouldEvaluatePageExperiment(new URL('http://localhost/sample/other'), experiment),
      false,
    );
  });

  it('transforms the URL for the default variant when the experiment is eligible', () => {
    const url = new URL('http://localhost/sample/page?foo=bar');

    const result = getPageExperimentUrl(url, 'Control', makeExperiment());

    assert.equal(result.href, 'http://localhost/sample/page--control?foo=bar');
  });

  it('uses the transformer owned by the resolved variant', () => {
    const url = new URL('http://localhost/sample/page?foo=bar');

    const result = getPageExperimentUrl(url, 'Treatment', makeExperiment());

    assert.equal(result.href, 'http://localhost/sample/page--treatment?foo=bar');
  });

  it('keeps the original URL when no transformer is configured for the variant', () => {
    const url = new URL('http://localhost/sample/page?foo=bar');

    const result = getPageExperimentUrl(url, 'Unknown', makeExperiment());

    assert.equal(result.href, 'http://localhost/sample/page?foo=bar');
  });

  it('keeps the original URL when the experiment is not eligible', () => {
    const url = new URL('http://localhost/sample/other?foo=bar');

    const result = getPageExperimentUrl(url, 'Treatment', makeExperiment());

    assert.equal(result.href, 'http://localhost/sample/other?foo=bar');
  });

  it('allows each experiment to own all eligibility logic', () => {
    const experiment = makeExperiment({
      isEligible: (url) => url.searchParams.get('enabled') === 'true',
    });

    assert.equal(
      shouldEvaluatePageExperiment(new URL('http://localhost/sample/page'), experiment),
      false,
    );
    assert.equal(
      shouldEvaluatePageExperiment(
        new URL('http://localhost/sample/page?enabled=true'),
        experiment,
      ),
      true,
    );
  });
});
