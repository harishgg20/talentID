
import pool from '../config/db';

const migrateEducation = async () => {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS user_education (
                id SERIAL PRIMARY KEY,
                user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
                institution VARCHAR(255) NOT NULL,
                degree VARCHAR(255),
                field_of_study VARCHAR(255),
                education_type VARCHAR(100),
                board VARCHAR(100),
                start_date DATE,
                end_date DATE,
                score VARCHAR(50),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);
        console.log('user_education table created successfully');
        process.exit(0);
    } catch (error) {
        console.error('Error creating user_education table:', error);
        process.exit(1);
    }
};

migrateEducation();
