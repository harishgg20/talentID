
import pool from '../config/db';

const migrateProjects = async () => {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS user_projects (
                id SERIAL PRIMARY KEY,
                user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
                title VARCHAR(255) NOT NULL,
                description TEXT,
                tags TEXT[],
                start_date DATE,
                end_date DATE,
                link VARCHAR(255),
                github_link VARCHAR(255),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);
        console.log('user_projects table created successfully');
        process.exit(0);
    } catch (error) {
        console.error('Error creating user_projects table:', error);
        process.exit(1);
    }
};

migrateProjects();
