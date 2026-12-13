import promClient from 'prom-client';

const collectDefaultMetrics = promClient.collectDefaultMetrics;

class LoadObserver {
  _app;
  htmlCounter;
  htmlLoadGauge;
  htmlResponseTime;

  constructor() {
    collectDefaultMetrics();
  }

  defineParams() {
    this.htmlCounter = new promClient.Counter({
      name: 'html_request_total',
      help: 'total request for html rendering',
      labelNames: ['path'],
    });

    this.htmlLoadGauge = new promClient.Gauge({
      name: 'html_request_load',
      help: 'total request for html rendering',
      labelNames: ['path'],
    });

    this.htmlResponseTime = new promClient.Histogram({
      name: 'html_response_time',
      help: 'how long it takes to return html to client',
      buckets: [200, 400, 600, 800, 1000, 1200, 1400, 1800, 2000, 2500, 3000, 4000],
      labelNames: ['path'],
    });
  }

  async register(app) {
    this._app = app;
    this.defineParams();

    await this._app.get('/metrics', async (req, reply) => {
      reply.header('Content-Type', promClient.register.contentType);
      reply.send(await promClient.register.metrics());
    });
  }

  htmlRequested(req) {
    const url = new URL(req.url, `${req.protocol}://${req.host}`);

    const acceptHeader = req.headers['accept'] || '';
    const isHtmlRequest = acceptHeader.includes('text/html');
    if (isHtmlRequest) {
      this.htmlLoadGauge.labels(`${url.origin}${url.pathname}`).inc();
      this.htmlCounter.labels(`${url.origin}${url.pathname}`).inc();
    }
  }

  htmlResponded(req) {
    const url = new URL(req.url, `${req.protocol}://${req.host}`);
    const acceptHeader = req.headers['accept'] || '';
    const isHtmlRequest = acceptHeader.includes('text/html');
    if (isHtmlRequest) {
      this.htmlResponseTime
        .labels(`${url.origin}${url.pathname}`)
        .observe(new Date().getTime() - req.startTime.getTime());
      this.htmlLoadGauge.labels(`${url.origin}${url.pathname}`).dec();
    }
  }
}

export default LoadObserver;
