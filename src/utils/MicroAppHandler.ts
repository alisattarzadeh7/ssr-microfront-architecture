import type { MicroAppInfo } from '@/types';
import type MicroAppGateway from '@/utils/MicroAppsGateway';
import { Failure, type Result, Success } from '@/utils/result';
import packageJson from '../../package.json';
import { parse } from 'node-html-parser';

export type MicroAppHtmlType = { body: string; head: string };

class MicroAppHandler {
  constructor(private readonly gateway: MicroAppGateway) {}

  async getResponse(fullUrl: URL, req?: Request) {
    return this.gateway.getResponse(fullUrl, req);
  }

  async getHtml(fullUrl: URL, req?: Request): Promise<Result<{ htmlObject: MicroAppHtmlType; headers: Record<string, unknown> }, Error>> {
    const upstreamRequest = req ? new Request(req) : undefined;
    if (upstreamRequest) {
      upstreamRequest.headers.set('accept', 'text/html');
      upstreamRequest.headers.delete('if-none-match');
      upstreamRequest.headers.delete('if-modified-since');
    }

    const res = await this.getResponse(fullUrl, upstreamRequest);
    if (res.isFailure) return new Failure(res.error as Error);
    const html = res.value.data;
    if (typeof html !== 'string') return new Failure(new Error('Upstream response is not HTML'));

    const root = parse(html, { lowerCaseTagName: false, comment: true });
    return new Success({
      htmlObject: {
        head: root.querySelector('head')?.innerHTML ?? '',
        body: root.querySelector('body')?.innerHTML ?? '',
      },
      headers: res.value.headers,
    });
  }

  async getApp(fullUrl: URL, req?: Request): Promise<Result<{ html: MicroAppHtmlType; appInfo: MicroAppInfo }, Error>> {
    const response = await this.getHtml(fullUrl, req);
    if (response.isFailure) return response;
    const headers = response.value.headers;
    return new Success({
      html: response.value.htmlObject,
      appInfo: {
        appName: String(headers['app-name'] ?? ''),
        appVersion: String(headers['app-version'] ?? ''),
        shellVersion: packageJson.version,
      },
    });
  }
}

export default MicroAppHandler;
