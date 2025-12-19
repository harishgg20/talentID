
const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    connectionString: process.env.DATABASE_URL
});

const run = async () => {
    try {
        console.log('✅ Marking all jobs as VERIFIED...');
        const res = await pool.query('UPDATE jobs SET is_verified = TRUE WHERE is_verified = FALSE');
        console.log(`Updated ${res.rowCount} jobs.`);
        process.exit(0);
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
};

run();
