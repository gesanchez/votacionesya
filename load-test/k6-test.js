import http from 'k6/http';
import { check, sleep } from 'k6';
import { randomString } from 'https://jslib.k6.io/k6-utils/1.2.0/index.js';

export const options = {
  stages: [
    { duration: '1m', target: 100 }, // Ramp up to 100 users
    { duration: '3m', target: 1000 }, // Stay at 1000 users
    { duration: '1m', target: 0 }, // Ramp down
  ],
  thresholds: {
    http_req_duration: ['p(99)<500'], // 99% of requests must be below 500ms
  },
};

const CANDIDATES = ['CANDIDATE_A', 'CANDIDATE_B', 'CANDIDATE_C'];
const REGIONS = ['North', 'South', 'East', 'West'];

export default function () {
  const url = 'http://localhost:3001/vote';
  const payload = JSON.stringify({
    voterId: `voter-${randomString(10)}`,
    candidateId: CANDIDATES[Math.floor(Math.random() * CANDIDATES.length)],
    region: REGIONS[Math.floor(Math.random() * REGIONS.length)],
  });

  const params = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  const res = http.post(url, payload, params);

  check(res, {
    'is status 202': (r) => r.status === 202,
  });

  sleep(0.1); // Small sleep to simulate user behavior and control RPS
}
