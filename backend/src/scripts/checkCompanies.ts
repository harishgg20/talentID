import pool from '../config/db';

const checkCompanies = async () => {
    try {
        // Query to unnest companies array and count unique entries
        const res = await pool.query(`
            SELECT COUNT(DISTINCT company) as count
            FROM dsa_problems,
            UNNEST(companies) as company
        `);

        console.log('Total Unique Companies:', res.rows[0].count);

        // Also list top 100 to verify variety
        const listRes = await pool.query(`
            SELECT company, COUNT(*) as problem_count
            FROM dsa_problems,
            UNNEST(companies) as company
            GROUP BY company
            ORDER BY problem_count DESC
            LIMIT 20
        `);
        console.log('Top 20 Companies:', listRes.rows);

    } catch (err) {
        console.error(err);
    } finally {
        process.exit();
    }
};

checkCompanies();
