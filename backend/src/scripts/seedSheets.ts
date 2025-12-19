
import pool from '../config/db';

const seedSheets = async () => {
    try {
        console.log('Seeding DSA Sheets...');

        // 1. Define Sheets
        const sheets = [
            {
                title: 'Blind 75 Must Do',
                slug: 'blind-75',
                description: 'The most famous 75 questions to crack any coding interview.',
                type: 'Official',
                tags: ['Interview', 'Must Do', 'High Frequency']
            },
            {
                title: 'NeetCode 150',
                slug: 'neetcode-150',
                description: 'A comprehensive roadmap covering all patterns.',
                type: 'Official',
                tags: ['Roadmap', 'Patterns', 'Comprehensive']
            },
            {
                title: 'Top Interview 150',
                slug: 'top-interview-150',
                description: 'Classic interview questions asked by FAANG.',
                type: 'Official',
                tags: ['FAANG', 'Interview']
            }
        ];

        for (const sheet of sheets) {
            // Insert Sheet
            const res = await pool.query(
                `INSERT INTO dsa_sheets (title, slug, description, type, tags) 
                 VALUES ($1, $2, $3, $4, $5) 
                 ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title 
                 RETURNING id`,
                [sheet.title, sheet.slug, sheet.description, sheet.type, sheet.tags]
            );
            const sheetId = res.rows[0].id;

            console.log(`Created Sheet: ${sheet.title}`);

            // Fetch Problems to populate (Mocking logic: filtering by difficulty/random for now as we lack exact mappings)
            // ideally we would map specific slugs like 'two-sum', '3sum' etc.
            let limit = 75;
            if (sheet.slug === 'neetcode-150') limit = 150;

            const problems = await pool.query(`
                SELECT slug FROM dsa_problems 
                ORDER BY RANDOM() 
                LIMIT $1
            `, [limit]);

            // Insert Sheet Problems
            let order = 1;
            for (const prob of problems.rows) {
                await pool.query(
                    `INSERT INTO dsa_sheet_problems (sheet_id, problem_slug, order_index) 
                     VALUES ($1, $2, $3) 
                     ON CONFLICT DO NOTHING`,
                    [sheetId, prob.slug, order++]
                );
            }
            console.log(`  -> Added ${problems.rowCount} problems to ${sheet.title}`);
        }

        console.log('Seeding Complete.');
    } catch (err) {
        console.error('Seeding failed:', err);
    } finally {
        process.exit();
    }
};

seedSheets();
