
import pool from '../config/db';

const migrateExperience = async () => {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS user_experience (
                id SERIAL PRIMARY KEY,
                user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
                job_title VARCHAR(255) NOT NULL,
                company_name VARCHAR(255) NOT NULL,
                employment_type VARCHAR(100),
                location VARCHAR(255),
                start_date DATE,
                end_date DATE,
                description TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);
        console.log('user_experience table created successfully');
        process.exit(0);
    } catch (error) {
        console.error('Error creating user_experience table:', error);
        process.exit(1);
    }
};

migrateExperience();
