import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = { stages: [{ duration: '30s', target: 10 }, { duration: '1m', target: 10 }, { duration: '30s', target: 0 }] };

export default function () {
  const routes = ['sample-one', 'sample-two'];
  const response = http.get(`http://localhost:3333/${routes[Math.floor(Math.random() * routes.length)]}/example`, { timeout: '10s' });
  check(response, { 'sample route responds': (result) => result.status === 200 });
  sleep(1);
}
