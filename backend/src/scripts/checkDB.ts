import pool from '../config/db';

const check = async () => {
    try {
        const res = await pool.query('SELECT title, companies FROM dsa_problems LIMIT 10');
        console.log('Sample Problems:', JSON.stringify(res.rows, null, 2));

        const countRes = await pool.query('SELECT count(*) FROM dsa_problems');
        console.log('Total Problems:', countRes.rows[0].count);

        const companyCount = await pool.query('SELECT count(*) FROM dsa_problems WHERE array_length(companies, 1) > 0');
        console.log('Problems with Companies:', companyCount.rows[0].count);

    } catch (err) {
        console.error(err);
    } finally {
        process.exit();
    }
};

check();
