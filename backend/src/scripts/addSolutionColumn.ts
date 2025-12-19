
import pool from '../config/db';

const migrate = async () => {
    try {
        console.log('Adding solution column to dsa_problems...');
        await pool.query(`
            ALTER TABLE dsa_problems 
            ADD COLUMN IF NOT EXISTS solution TEXT;
        `);
        console.log('Migration successful!');
    } catch (error) {
        console.error('Migration failed:', error);
    } finally {
        await pool.end();
    }
};

migrate();
