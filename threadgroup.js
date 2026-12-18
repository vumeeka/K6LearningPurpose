import http from 'k6/http';
import { check, sleep, group } from 'k6';
const BaseUrl = 'https://www.saucedemo.com/';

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

    group('Login Page', () => {
        const response = http.get(BaseUrl);
        check(response, {
            'status is 200': (res) => res.status === 200,
            'page contains Swag Labs': (res) => res.body.includes('Swag Labs'),

        })
    }
    )
    group('Inventory Page (unauthenticated)', () => {
        const response = http.get(`${BaseUrl}inventory.html`);
        check(response, {
            'redirects to the login page': (res) => res.url === BaseUrl,
            'login page loads successfully': (res) => res.status === 200 && res.body.includes('Swag Labs'),
        })
    })
}
sleep(1);


