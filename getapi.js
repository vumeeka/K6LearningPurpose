import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
    vus: 10,
    duration: '3s',
    iterations: 10}
    

export default function () {
    const response = http.get('https://www.saucedemo.com/');

    // Verify the HTTP status and that the expected page content is returned.
    check(response, {
        'status is 200': (res) => res.status === 200,
        'page contains Swag Labs': (res) => res.body.includes('Swag Labs'),
    });

    sleep(1);
}
