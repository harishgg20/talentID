import pool from '../config/db';

const testQuery = async () => {
    try {
        const company = 'Amazon';

        console.log('--- TEST 1: Current Logic (Wildcards) ---');
        // This mimics the current bug: params.push(`%${company}%`)
        const q1 = `SELECT count(*) FROM dsa_problems WHERE $1 = ANY(companies)`;
        const res1 = await pool.query(q1, [`%${company}%`]);
        console.log(`Query with "%${company}%": ${res1.rows[0].count} problems`);

        console.log('--- TEST 2: Fixed Logic (Exact) ---');
        const q2 = `SELECT count(*) FROM dsa_problems WHERE $1 = ANY(companies)`;
        const res2 = await pool.query(q2, [company]);
        console.log(`Query with "${company}": ${res2.rows[0].count} problems`);

    } catch (err) {
        console.error(err);
    } finally {
        process.exit();
    }
};

testQuery();
