
import pool from '../config/db';

const debugJobs = async () => {
    try {
        console.log('🔍 Debugging Job Data...');

        const countRes = await pool.query('SELECT COUNT(*) FROM jobs');
        console.log(`Total Jobs: ${countRes.rows[0].count}`);

        const verifiedRes = await pool.query('SELECT COUNT(*) FROM jobs WHERE is_verified = TRUE');
        console.log(`Verified Jobs: ${verifiedRes.rows[0].count}`);

        const sampleRes = await pool.query('SELECT id, title, company, is_verified, job_type FROM jobs LIMIT 10');
        console.table(sampleRes.rows);

        process.exit(0);
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
};

debugJobs();
