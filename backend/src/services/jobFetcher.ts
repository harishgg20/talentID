
import axios from 'axios';
import pool from '../config/db';

const ARBEITNOW_URL = 'https://www.arbeitnow.com/api/job-board-api';

interface ArbeitnowJob {
    slug: string;
    company_name: string;
    title: string;
    description: string;
    remote: boolean;
    url: string; // The application url
    tags: string[];
    job_types: string[];
    location: string;
    created_at: number;
}

export const fetchVerifiedJobs = async (): Promise<void> => {
    console.log('🚀 Starting fetch from Arbeitnow API...');
    try {
        // Fetch 5 pages to get a good volume
        for (let page = 1; page <= 5; page++) {
            console.log(`Fetching page ${page}...`);
            const response = await axios.get(`${ARBEITNOW_URL}?page=${page}`);
            const jobs: ArbeitnowJob[] = response.data.data;

            if (!jobs || jobs.length === 0) break;

            for (const job of jobs) {
                // Filter for tech jobs roughly based on tags/title
                // Arbeitnow is mostly tech, so we can be generous
                const isTech = job.tags.some(t =>
                    ['developer', 'engineer', 'data', 'design', 'product', 'javascript', 'python', 'react'].includes(t.toLowerCase())
                ) || /developer|engineer|software|full stack|frontend|backend|data/i.test(job.title);

                if (!isTech) continue;

                // Filter for Indian Jobs Only
                const location = job.location.toLowerCase();
                const isIndia = /india|bangalore|bengaluru|delhi|mumbai|pune|hyderabad|chennai|gurgaon|noida|kolkata|remote/i.test(location);

                if (!isIndia) continue;



                const description = job.description; // HTML content

                // Upsert into jobs table
                // Mapping:
                // url -> source_url (It's the apply link usually or job board link)
                // We trust Arbeitnow as verified
                try {
                    await pool.query(`
                        INSERT INTO jobs 
                        (title, company, location, job_type, source_url, apply_link, description, tags, is_verified, verification_status, last_checked_at)
                        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, TRUE, 'VERIFIED', NOW())
                        ON CONFLICT (source_url) 
                        DO UPDATE SET 
                            title = EXCLUDED.title,
                            company = EXCLUDED.company,
                            description = EXCLUDED.description,
                            updated_at = NOW();
                    `, [
                        job.title,
                        job.company_name,
                        job.location,
                        job.job_types[0] || 'Full Time',
                        job.url, // Source URL
                        job.url, // Apply Link (Arbeitnow provides direct link usually)
                        description,
                        job.tags,
                    ]);
                } catch (dbError) {
                    console.error(`Failed to insert job ${job.slug}:`, dbError);
                }
            }
        }
        console.log('✅ Arbeitnow fetch complete.');

    } catch (error) {
        console.error('❌ Error fetching from Arbeitnow:', error);

    }
};

export const cleanupExpiredJobs = async (): Promise<void> => {
    console.log('🧹 Cleaning up expired jobs...');
    try {
        const result = await pool.query(`
            DELETE FROM jobs 
            WHERE deadline IS NOT NULL 
            AND deadline < NOW();
        `);
        console.log(`✅ Deleted ${result.rowCount} expired jobs.`);
    } catch (error) {
        console.error('❌ Error cleaning up jobs:', error);
    }
};
