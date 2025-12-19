
import pool from '../config/db';

const migrateFinal = async () => {
    try {
        // saved_jobs
        await pool.query(`
            CREATE TABLE IF NOT EXISTS saved_jobs (
                id SERIAL PRIMARY KEY,
                user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
                job_title VARCHAR(255) NOT NULL,
                company VARCHAR(255) NOT NULL,
                location VARCHAR(255),
                salary VARCHAR(100),
                job_link VARCHAR(500),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);

        // job_alerts
        await pool.query(`
            CREATE TABLE IF NOT EXISTS job_alerts (
                id SERIAL PRIMARY KEY,
                user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
                keywords VARCHAR(255) NOT NULL,
                location VARCHAR(255),
                frequency VARCHAR(50) DEFAULT 'daily',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);

        // Add resume columns to users if not exist
        await pool.query(`
            ALTER TABLE users 
            ADD COLUMN IF NOT EXISTS resume_url VARCHAR(500),
            ADD COLUMN IF NOT EXISTS resume_name VARCHAR(255);
        `);

        console.log('Final migration completed successfully');
        process.exit(0);
    } catch (error) {
        console.error('Error in final migration:', error);
        process.exit(1);
    }
};

migrateFinal();
