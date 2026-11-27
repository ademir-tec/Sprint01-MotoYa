import http from 'k6/http';
import { check, sleep } from 'k6';
import { SharedArray } from 'k6/data';

const base = __ENV.BASE_URL || 'http://127.0.0.1:5001/demo-motoya/southamerica-west1/api';
const local = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?(?:\/|$)/.test(base);
if (!local) throw new Error('Este script solo permite un servidor local');
const peak = Number(__ENV.MAX_VUS || 25);
if (!Number.isInteger(peak) || peak < 1 || peak > 2000) throw new Error('MAX_VUS debe estar entre 1 y 2000');
const identities = new SharedArray('local identities', () => __ENV.FIXTURES_FILE
  ? JSON.parse(open(__ENV.FIXTURES_FILE))
  : [{ token: __ENV.ID_TOKEN, requestId: __ENV.REQUEST_ID }]);
if (!identities.length || identities.some(i => !i.token || !/^[A-Za-z0-9_-]{1,64}$/.test(i.requestId || ''))) throw new Error('Define identidades válidas del emulador');
if (__ENV.FIXTURES_FILE && identities.length < peak) throw new Error('Faltan cuentas de prueba para asignar una distinta a cada usuario virtual');
const smoke = __ENV.SMOKE === 'true';

export const options = {
  scenarios: { offers: { executor: 'ramping-vus', startVUs: 0,
    stages: smoke ? [{ duration: '5s', target: Math.min(10, peak) }, { duration: '5s', target: Math.min(10, peak) }, { duration: '5s', target: 0 }]
    : [{ duration: '10s', target: 1 }, { duration: '10s', target: Math.min(10, peak) },
      { duration: '10s', target: Math.min(25, peak) }, { duration: '10s', target: Math.min(100, peak) },
      { duration: '15s', target: Math.min(500, peak) }, { duration: '15s', target: Math.min(1000, peak) },
      { duration: '20s', target: peak }, { duration: '20s', target: peak }, { duration: '10s', target: 0 }],
    gracefulRampDown: '5s', gracefulStop: '10s' } },
  discardResponseBodies: false,
  systemTags: ['status', 'method', 'name', 'scenario', 'expected_response'],
  thresholds: { http_req_failed: ['rate<0.01'], http_req_duration: ['p(95)<1500'], checks: ['rate>0.99'] },
};
export default function () {
  const identity = identities[(__VU - 1) % identities.length];
  const response = http.get(`${base}/api/v1/requests/${identity.requestId}/offers`, {
    headers: { Authorization: `Bearer ${identity.token}` }, timeout: '10s',
    tags: { name: 'listOwnOffers' },
  });
  check(response, { 'ofertas propias: HTTP 200 y una oferta': r => r.status === 200 && r.json('offers').length === 1 });
  sleep(1);
}
