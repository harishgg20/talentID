
import pool from '../config/db';

const migrateSkills = async () => {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS user_skills (
                id SERIAL PRIMARY KEY,
                user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
                category VARCHAR(100) NOT NULL,
                skills TEXT[] NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);
        console.log('user_skills table created successfully');
        process.exit(0);
    } catch (error) {
        console.error('Error creating user_skills table:', error);
        process.exit(1);
    }
};

migrateSkills();
