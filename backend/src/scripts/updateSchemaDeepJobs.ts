
import pool from '../config/db';

const runMigration = async () => {
    try {
        console.log('Running Deep Extraction Schema Migration...');

        // Add new columns for deep details
        await pool.query(`
            ALTER TABLE jobs 
            ADD COLUMN IF NOT EXISTS hr_contact TEXT,
            ADD COLUMN IF NOT EXISTS deadline TIMESTAMP,
            ADD COLUMN IF NOT EXISTS posted_date TIMESTAMP;
        `);
        console.log('✅ Added hr_contact, deadline, posted_date columns.');

        console.log('Migration completed successfully.');
        process.exit(0);
    } catch (error) {
        console.error('❌ Migration failed:', error);
        process.exit(1);
    }
};

runMigration();
