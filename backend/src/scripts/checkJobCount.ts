
import pool from '../config/db';

const checkJobs = async () => {
    try {
        const res = await pool.query('SELECT COUNT(*) FROM jobs');
        console.log('✅ Total Jobs in DB:', res.rows[0].count);

        const recent = await pool.query('SELECT COUNT(*) FROM jobs WHERE created_at > NOW() - INTERVAL \'1 hour\'');
        console.log('🕒 Jobs created in last 1 hour:', recent.rows[0].count);

        process.exit(0);
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
};

checkJobs();
