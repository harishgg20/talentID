
const axios = require('axios');

const testApi = async () => {
    try {
        console.log('Fetching /api/jobs?page=1&limit=10 ...');
        const res = await axios.get('http://localhost:5000/api/jobs?page=1&limit=10');
        console.log('Status:', res.status);
        console.log('Total:', res.data.total);
        console.log('Jobs in page:', res.data.jobs?.length);
        if (res.data.jobs?.length > 0) {
            console.log('First Job:', JSON.stringify(res.data.jobs[0], null, 2));
        } else {
            console.log('Jobs array is empty:', res.data.jobs);
        }
    } catch (e) {
        console.error('API Error:', e.message);
        if (e.response) console.error('Data:', e.response.data);
    }
};

testApi();
