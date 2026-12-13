import axios, { type AxiosResponse } from 'axios';
import http from 'node:http';
import https from 'node:https';
import promClient from 'prom-client';
import { Failure, type Result, Success } from './result';
import { getServerLogger } from './serverLogger';

const httpAgent = new http.Agent({ keepAlive: true });
const httpsAgent = new https.Agent({ keepAlive: true });
const responseTime = new promClient.Histogram({
  name: 'microapp_response_time_ms',
  help: 'Time spent waiting for a micro-app response',
  buckets: [200, 400, 800, 1200, 2000, 4000],
  labelNames: ['app'],
});

class MicroApp {
  constructor(readonly name: string, readonly url: URL) {}

  async getContent(currentUrl: URL, req?: Request): Promise<Result<AxiosResponse<string>, Error>> {
    if (typeof window !== 'undefined') throw new Error('Micro-app requests run on the server');

    const upstreamUrl = new URL(currentUrl);
    upstreamUrl.host = this.url.host;
    upstreamUrl.protocol = this.url.protocol;
    upstreamUrl.port = this.url.port;
    const headers: Record<string, string> = {};
    req?.headers.forEach((value, key) => { headers[key] = value; });
    const started = Date.now();

    try {
      const response = await axios.get<string>(upstreamUrl.href, {
        timeout: 15_000,
        maxRedirects: 5,
        headers: { ...headers, host: upstreamUrl.host },
        validateStatus: (status) => (status >= 200 && status < 300) || status === 304,
        httpAgent,
        httpsAgent,
      });
      responseTime.labels(this.name).observe(Date.now() - started);
      getServerLogger().info({ app: this.name, path: currentUrl.pathname, status: response.status }, 'Micro-app responded');
      return new Success(response);
    } catch (error) {
      const failure = error as Error & { code?: string; response?: { status?: number } };
      getServerLogger().error({
        app: this.name,
        path: currentUrl.pathname,
        error: { name: failure.name, message: failure.message, code: failure.code, status: failure.response?.status },
      }, 'Micro-app request failed');
      return new Failure(error as Error);
    }
  }
}

export default MicroApp;
