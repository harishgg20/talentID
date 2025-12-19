const axios = require('axios');

async function test() {
    try {
        console.log("Sending request...");
        const response = await axios.post('http://localhost:5000/api/auth/login',
            { email: 'test@example.com', password: 'password' },
            { headers: { 'Content-Type': 'application/json' } }
        );
        console.log('Status:', response.status);
        console.log('Data:', response.data);
    } catch (err) {
        if (err.response) {
            console.log('Status:', err.response.status);
            console.log('Content-Type:', err.response.headers['content-type']);
            console.log('Data:', err.response.data);
        } else {
            console.error('Error:', err.message);
        }
    }
}

test();
