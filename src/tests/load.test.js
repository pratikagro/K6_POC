import http from 'k6/http';
import { sleep } from 'k6';
import { options } from '../../config/options';

export default function () {
  const url = 'https://test.k6.io';
  const res = http.get(url);
  
  console.log('Load Test - Response status: ' + res.status);
  console.log('Load Test - Response time: ' + res.timings.duration + ' ms');
  
  sleep(1);
}