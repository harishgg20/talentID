import pool from '../config/db';

const updateSchema = async () => {
    try {
        console.log('Running DSA Schema Update...');
        await pool.query(`
            CREATE TABLE IF NOT EXISTS dsa_problems (
                id SERIAL PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                slug VARCHAR(255) UNIQUE NOT NULL,
                difficulty VARCHAR(20),
                tags TEXT[],
                companies TEXT[],
                platform VARCHAR(50) DEFAULT 'LeetCode',
                url VARCHAR(255) NOT NULL,
                acceptance_rate FLOAT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);
        console.log('✅ DSA Schema Updated Successfully');
        process.exit(0);
    } catch (error) {
        console.error('❌ DSA Schema Update Failed', error);
        process.exit(1);
    }
};

updateSchema();
