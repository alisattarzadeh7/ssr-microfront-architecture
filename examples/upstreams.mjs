import http from 'node:http';

const apps = [
  { name: 'sample-one', port: 4101, framework: 'React' },
  { name: 'sample-two', port: 4102, framework: 'Vue' },
];

for (const app of apps) {
  http.createServer((request, response) => {
    const path = (request.url ?? '/').replace(/[&<>"]/g, (character) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;',
    })[character]);
    response.writeHead(200, {
      'content-type': 'text/html; charset=utf-8',
      'app-name': app.name,
      'app-version': '1.0.0',
    });
    response.end(`<!doctype html><html><head><meta name="description" content="Neutral upstream sample"></head><body><h1>${app.framework} composition sample</h1><p>Upstream path: ${path}</p></body></html>`);
  }).listen(app.port, () => console.log(`${app.name} listening on ${app.port}`));
}
