import { sleep } from '@hydra-micro-front/utils';

const RETRY_DELAYS_MS = [500, 1500];

/** Match Home Micro App's bounded backoff for transient module-load failures. */
export async function importWithRetry<T>(importer: () => Promise<T>): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= RETRY_DELAYS_MS.length; attempt++) {
    try {
      return await importer();
    } catch (error) {
      lastError = error;
      if (attempt === RETRY_DELAYS_MS.length) break;
      await sleep(RETRY_DELAYS_MS[attempt]);
    }
  }
  throw lastError;
}
