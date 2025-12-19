
import pool from '../config/db';

const migrateHobbies = async () => {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS user_hobbies (
                id SERIAL PRIMARY KEY,
                user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
                name VARCHAR(255) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);
        console.log('user_hobbies table created successfully');
        process.exit(0);
    } catch (error) {
        console.error('Error creating user_hobbies table:', error);
        process.exit(1);
    }
};

migrateHobbies();
