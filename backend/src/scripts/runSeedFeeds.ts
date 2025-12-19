import pool from '../config/db';
import fs from 'fs';
import path from 'path';

const seed = async () => {
    try {
        const sqlPath = path.join(__dirname, 'seedFeeds.sql');
        const sql = fs.readFileSync(sqlPath, 'utf8');
        await pool.query(sql);
        console.log('✅ Feeds Seeded Successfully');
        process.exit(0);
    } catch (error) {
        console.error('❌ Feed Seeding Failed', error);
        process.exit(1);
    }
};

seed();
