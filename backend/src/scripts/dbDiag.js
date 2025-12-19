
const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    connectionString: process.env.DATABASE_URL
});

const run = async () => {
    try {
        console.log('--- DB DIAGNOSTIC ---');
        const count = await pool.query('SELECT COUNT(*) FROM jobs');
        console.log('Total Jobs:', count.rows[0].count);

        const verified = await pool.query('SELECT COUNT(*) FROM jobs WHERE is_verified = TRUE');
        console.log('Verified Jobs:', verified.rows[0].count);

        const types = await pool.query('SELECT job_type, COUNT(*) FROM jobs GROUP BY job_type');
        console.log('Job Types:', types.rows);

        const sample = await pool.query('SELECT id, title, is_verified, job_type FROM jobs LIMIT 3');
        console.log('Sample:', sample.rows);

        process.exit(0);
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
};

run();
