
import pool from '../config/db';

const migrateRemaining = async () => {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS notifications (
                id SERIAL PRIMARY KEY,
                user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
                title VARCHAR(255) NOT NULL,
                message TEXT NOT NULL,
                type VARCHAR(50) DEFAULT 'system',
                read BOOLEAN DEFAULT FALSE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS resume_reviews (
                id SERIAL PRIMARY KEY,
                user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
                resume_name VARCHAR(255),
                ats_score INTEGER,
                feedback TEXT,
                missing_keywords TEXT[],
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS roadmaps (
                id SERIAL PRIMARY KEY,
                slug VARCHAR(255) UNIQUE NOT NULL,
                title VARCHAR(255) NOT NULL,
                description TEXT,
                role_summary TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS roadmap_modules (
                id SERIAL PRIMARY KEY,
                roadmap_id INTEGER REFERENCES roadmaps(id) ON DELETE CASCADE,
                title VARCHAR(255) NOT NULL,
                description TEXT,
                order_index INTEGER NOT NULL
            );

            CREATE TABLE IF NOT EXISTS roadmap_topics (
                id SERIAL PRIMARY KEY,
                module_id INTEGER REFERENCES roadmap_modules(id) ON DELETE CASCADE,
                title VARCHAR(255) NOT NULL,
                is_completed BOOLEAN DEFAULT FALSE
            );

            CREATE TABLE IF NOT EXISTS roadmap_resources (
                id SERIAL PRIMARY KEY,
                topic_id INTEGER REFERENCES roadmap_topics(id) ON DELETE CASCADE,
                title VARCHAR(255) NOT NULL,
                type VARCHAR(50),
                url VARCHAR(500) NOT NULL
            );
        `);

        console.log('Remaining database tables created successfully');
        process.exit(0);
    } catch (error) {
        console.error('Error in remaining migration:', error);
        process.exit(1);
    }
};

migrateRemaining();
