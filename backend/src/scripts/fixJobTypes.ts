
import pool from '../config/db';

const fixJobTypes = async () => {
    try {
        console.log('🛠️ Fixing Job Types...');
        const res = await pool.query(`
            UPDATE jobs 
            SET job_type = 'Full Time' 
            WHERE job_type IS NULL OR job_type = 'undefined' OR job_type = ''
        `);
        console.log(`✅ Updated ${res.rowCount} jobs to 'Full Time'.`);
        process.exit(0);
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
};

fixJobTypes();
