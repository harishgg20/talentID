
import dotenv from 'dotenv';
dotenv.config();

console.log('Database URL:', process.env.DATABASE_URL ? process.env.DATABASE_URL.replace(/:[^:]*@/, ':****@') : 'UNDEFINED');

// Force 127.0.0.1 if using localhost (avoids some node v17+ issues)
if (process.env.DATABASE_URL && process.env.DATABASE_URL.includes('localhost')) {
    process.env.DATABASE_URL = process.env.DATABASE_URL.replace('localhost', '127.0.0.1');
}

import pool from '../config/db';

const updateSchema = async () => {
    try {
        console.log('🔄 Running Schema Update for DSA Sheets...');

        await pool.query(`
            CREATE TABLE IF NOT EXISTS dsa_sheets (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                title VARCHAR(255) NOT NULL,
                slug VARCHAR(255) UNIQUE NOT NULL,
                description TEXT,
                author VARCHAR(100) DEFAULT 'TalentID',
                type VARCHAR(50) DEFAULT 'Official',
                tags TEXT[],
                created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS dsa_sheet_problems (
                sheet_id UUID REFERENCES dsa_sheets(id) ON DELETE CASCADE,
                problem_slug VARCHAR(255) REFERENCES dsa_problems(slug) ON DELETE CASCADE,
                order_index INT,
                PRIMARY KEY (sheet_id, problem_slug)
            );
        `);

        console.log('✅ Schema Update Complete!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Schema Update Failed:', error);
        process.exit(1);
    }
};

updateSchema();
