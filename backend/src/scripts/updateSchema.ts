import pool from '../config/db';

const updateSchema = async () => {
    try {
        console.log('Running Schema Update...');
        await pool.query(`
            CREATE TABLE IF NOT EXISTS articles (
                id SERIAL PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                summary TEXT,
                content TEXT,
                image_url VARCHAR(255),
                source_url VARCHAR(255) UNIQUE NOT NULL,
                category VARCHAR(50),
                tags TEXT[],
                published_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS feed_sources (
                id SERIAL PRIMARY KEY,
                name VARCHAR(100) NOT NULL,
                url VARCHAR(255) NOT NULL,
                type VARCHAR(20) DEFAULT 'RSS',
                last_fetched_at TIMESTAMP
            );
        `);
        console.log('✅ Schema Updated Successfully');
        process.exit(0);
    } catch (error) {
        console.error('❌ Schema Update Failed', error);
        process.exit(1);
    }
};

updateSchema();
