import pool from '../config/db';
import fs from 'fs';
import path from 'path';

const initDb = async () => {
    try {
        const sqlPath = path.join(__dirname, 'init.sql');
        const sql = fs.readFileSync(sqlPath, 'utf8');
        await pool.query(sql);
        console.log('Database initialized successfully');
    } catch (err) {
        console.error('Error initializing database', err);
    } finally {
        // We don't close the pool here because this might be called during app startup
    }
};

export default initDb;
