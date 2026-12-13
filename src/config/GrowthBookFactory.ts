import { GrowthBook } from '@growthbook/growthbook';
import axios from 'axios';
import type { GrowthBookAttributes } from '@/utils/getGrowthbookAttributes';
import { getServerLogger } from '@/utils/serverLogger.ts';

class GrowthBookFactory {
  private payload = undefined;
  private expiresAt = 0;
  private isRevalidating = false;
  private payloadRevision = 0;
  private payloadFetchedAt: string | undefined;

  private async initialize(attributes: GrowthBookAttributes) {
    const payloadRevision = this.payloadRevision;
    const payloadFetchedAt = this.payloadFetchedAt;
    const payloadAvailable = !!this.payload;
    const logger = getServerLogger();

    const growthbook = new GrowthBook({
      decryptionKey: process.env.DECRYPTION_KEY,
      clientKey: process.env.GROWTHBOOK_CLIENT_KEY,
      attributes,
      onFeatureUsage: (featureKey, result) => {
        try {
          logger.info(
            {
              event: 'growthbook_feature_evaluated',
              growthbookId: attributes.id,
              featureKey,
              variant: String(result.value),
              source: result.source,
              ruleId: result.ruleId || undefined,
              experimentKey: result.experiment?.key,
              variationId: result.experimentResult?.variationId,
              variationKey: result.experimentResult?.key,
              inExperiment: result.experimentResult?.inExperiment ?? false,
              hashAttribute: result.experimentResult?.hashAttribute,
              hashValue: result.experimentResult?.hashValue,
              host: attributes.host,
              signedIn: attributes.signedIn,
              payloadRevision,
              payloadFetchedAt,
              payloadAvailable,
            },
            'GrowthBook feature evaluated',
          );
        } catch {}
      },
    });

    await growthbook.init({
      payload: this.payload,
    });

    return growthbook;
  }

  async create(attributes: GrowthBookAttributes) {
    if ((Date.now() < this.expiresAt && this.payload) || this.isRevalidating) {
      return this.initialize(attributes);
    }

    this.isRevalidating = true;
    // SWR strategy
    if (this.payload)
      axios
        .get(`${process.env.GROWTHBOOK_URL ?? 'http://localhost:4101'}/features/${process.env.GROWTHBOOK_CLIENT_KEY}`)
        .then((res) => {
          this.payload = res.data;
          this.expiresAt = Date.now() + 120_000; // 2 minute
          this.payloadRevision += 1;
          this.payloadFetchedAt = new Date().toISOString();
        })
        .catch((e) => {
          console.log({ e });
        })
        .finally(() => {
          this.isRevalidating = false;
        });
    else {
      try {
        const res = await axios.get(
          `${process.env.GROWTHBOOK_URL ?? 'http://localhost:4101'}/features/${process.env.GROWTHBOOK_CLIENT_KEY}`,
        );
        this.payload = res.data;
        this.expiresAt = Date.now() + 120_000; // 2 minute
        this.payloadRevision += 1;
        this.payloadFetchedAt = new Date().toISOString();
      } catch (e) {
        console.log({ e });
      }
      this.isRevalidating = false;
    }

    return this.initialize(attributes);
  }
}

const growthBookFactory = new GrowthBookFactory();

export default growthBookFactory;
