export let options = {
  vus: 10,
  duration: '30s',
  rps: 100, // requests per second
  thresholds: {
    'http_req_duration': ['p(95)<200'], // 95% of requests should be below 200ms
    'http_req_failed': ['rate<0.01'], // error rate should be less than 1%
  },
};