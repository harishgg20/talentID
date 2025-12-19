
import pool from '../config/db';

const runMigration = async () => {
    try {
        console.log('Running Job Schema Migration...');

        // 1. Add new columns to jobs table if they don't exist
        await pool.query(`
            ALTER TABLE jobs 
            ADD COLUMN IF NOT EXISTS description TEXT,
            ADD COLUMN IF NOT EXISTS tags TEXT[],
            ADD COLUMN IF NOT EXISTS apply_link TEXT;
        `);
        console.log('✅ Updated jobs table.');

        // 2. Create company_targets table
        await pool.query(`
            CREATE TABLE IF NOT EXISTS company_targets (
                id SERIAL PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                careers_url VARCHAR(500) UNIQUE NOT NULL,
                last_scraped_at TIMESTAMP,
                is_active BOOLEAN DEFAULT TRUE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);
        console.log('✅ Created company_targets table.');

        // 3. Seed initial companies
        await pool.query(`
            INSERT INTO company_targets (name, careers_url) VALUES
            ('Google', 'https://www.google.com/about/careers/applications/jobs/results/'),
            ('Microsoft', 'https://careers.microsoft.com/v2/global/en/home.html'),
            ('Amazon', 'https://www.amazon.jobs/en/'),
            ('Netflix', 'https://jobs.netflix.com/search'),
            ('Meta', 'https://www.metacareers.com/jobs')
            ON CONFLICT (careers_url) DO NOTHING;
        `);
        console.log('✅ Seeded initial target companies.');

        console.log('Migration completed successfully.');
        process.exit(0);
    } catch (error) {
        console.error('❌ Migration failed:', error);
        process.exit(1);
    }
};

runMigration();
