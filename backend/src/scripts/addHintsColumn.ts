
import pool from '../config/db';

const migrate = async () => {
    try {
        console.log('Running migration to add hints and starter_code...');

        await pool.query(`
            ALTER TABLE dsa_problems 
            ADD COLUMN IF NOT EXISTS hints TEXT[],
            ADD COLUMN IF NOT EXISTS starter_code TEXT;
        `);

        console.log('Migration successful: Columns added.');
    } catch (err) {
        console.error('Migration failed:', err);
    } finally {
        process.exit();
    }
};

migrate();
