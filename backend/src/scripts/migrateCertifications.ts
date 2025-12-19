
import pool from '../config/db';

const migrateCertifications = async () => {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS user_certifications (
                id SERIAL PRIMARY KEY,
                user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
                name VARCHAR(255) NOT NULL,
                issuer VARCHAR(255) NOT NULL,
                issue_date DATE,
                expiry_date DATE,
                credential_url VARCHAR(255),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);
        console.log('user_certifications table created successfully');
        process.exit(0);
    } catch (error) {
        console.error('Error creating user_certifications table:', error);
        process.exit(1);
    }
};

migrateCertifications();
