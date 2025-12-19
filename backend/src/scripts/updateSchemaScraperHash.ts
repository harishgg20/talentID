
import pool from '../config/db';

const runMigration = async () => {
    try {
        console.log('Running Scraper Optimization Migration...');

        // Add last_content_hash to company_targets
        await pool.query(`
            ALTER TABLE company_targets 
            ADD COLUMN IF NOT EXISTS last_content_hash VARCHAR(64);
        `);
        console.log('✅ Added last_content_hash column to company_targets.');

        console.log('Migration completed successfully.');
        process.exit(0);
    } catch (error) {
        console.error('❌ Migration failed:', error);
        process.exit(1);
    }
};

runMigration();
