import pool from '../config/db';

const simpleCheck = async () => {
    try {
        const res = await pool.query(`
            SELECT COUNT(DISTINCT company) as count
            FROM dsa_problems,
            UNNEST(companies) as company
        `);
        console.log('FINAL_COUNT:', res.rows[0].count);
    } catch (e) { console.error(e); }
    process.exit();
};
simpleCheck();
