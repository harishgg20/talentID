import pool from '../config/db';

const checkCompanies = async () => {
    try {
        console.log('--- Checking Company Names and Counts ---');
        // Unnest the companies array and count occurrences
        const res = await pool.query(`
            SELECT unnest(companies) as company_name, count(*) 
            FROM dsa_problems 
            GROUP BY company_name 
            ORDER BY count(*) DESC 
            LIMIT 20;
        `);

        console.table(res.rows);

        console.log('\n--- Checking Specific Company: "Amazon" ---');
        const amazon = await pool.query(`SELECT count(*) FROM dsa_problems WHERE 'Amazon' = ANY(companies)`);
        console.log(`Exact match "Amazon": ${amazon.rows[0].count}`);

        const amazonLike = await pool.query(`SELECT count(*) FROM dsa_problems WHERE EXISTS (SELECT 1 FROM unnest(companies) c WHERE c ILIKE '%Amazon%')`);
        console.log(`Like match "%Amazon%": ${amazonLike.rows[0].count}`);

    } catch (err) {
        console.error(err);
    } finally {
        process.exit();
    }
};

checkCompanies();
