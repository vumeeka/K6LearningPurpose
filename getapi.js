import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
    stages: [
        { duration: '10s', target: 10 },
        { duration: '7s', target: 10 },
        { duration: '5s', target: 0 },
    ],
    thresholds: {
        
        http_req_duration: ['p(95)<1000']
    }
}

export default function () {
    const response = http.get('https://www.saucedemo.com/');

    // Verify the HTTP status and that the expected page content is returned.
    check(response, {
        'status is 200': (res) => res.status === 200,
        'page contains Swag Labs': (res) => res.body.includes('Swag Labs'),
    });

    sleep(1);
}
