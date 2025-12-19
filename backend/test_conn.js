const http = require('http');

const req = http.request({
    host: 'localhost',
    port: 5000,
    path: '/api/dsa/stats',
    method: 'GET'
}, (res) => {
    console.log(`STATUS: ${res.statusCode}`);
    res.on('data', (chunk) => {
        console.log(`BODY: ${chunk}`);
    });
});

req.on('error', (e) => {
    console.error(`problem with request: ${e.message}`);
});

req.end();
