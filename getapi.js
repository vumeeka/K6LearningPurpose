import http from 'k6/http';
import { sleep} from 'k6';

export const options = {
    vus: 10,
    duration: '30s',
    iterations: 100}
export default function (){
    http.get('https://www.saucedemo.com/');
    sleep(1);
}