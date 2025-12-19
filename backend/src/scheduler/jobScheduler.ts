import cron from 'node-cron';
import pool from '../config/db';
import { verifyUrl } from '../services/verificationService';
import { fetchDailyProblems, fetchDailyVideos } from '../services/dsaAggregator';
import { fetchVerifiedJobs } from '../services/jobFetcher';
import { fetchAIJobs } from '../services/aiJobScraper';

// Function to re-verify all jobs
const verifyAllJobs = async () => {
    console.log('Running scheduled job verification...');
    try {
        const result = await pool.query('SELECT * FROM jobs');
        const jobs = result.rows;

        for (const job of jobs) {
            const verification = await verifyUrl(job.source_url);

            if (job.verification_status !== verification.status) {
                console.log(`Updating job ${job.id}: ${job.verification_status} -> ${verification.status}`);
                await pool.query(
                    'UPDATE jobs SET is_verified = $1, verification_status = $2, last_checked_at = NOW() WHERE id = $3',
                    [verification.isVerified, verification.status, job.id]
                );
            }
        }
        console.log('Job verification complete.');
    } catch (error) {
        console.error('Error in job verification scheduler:', error);
    }
};

// Schedule tasks to be run on the server.
export const initScheduler = () => {
    // 1. Job Verification: Runs every hour at minute 0
    cron.schedule('0 * * * *', () => {
        verifyAllJobs();
    });

    // 2. DAILY DSA FETCH: Runs every day at midnight (00:30)
    cron.schedule('30 0 * * *', () => {
        console.log('🌙 Running Daily DSA Content Fetch...');
        fetchDailyProblems(20);
        fetchDailyVideos(20);
    });

    // 3. JOB FETCH (Arbeitnow): Runs every 12 hours (9 AM / 9 PM)
    cron.schedule('0 9,21 * * *', () => {
        fetchVerifiedJobs();
    });

    // 4. AI SMART SCRAPER: Runs every 12 hours (9 AM / 9 PM)
    cron.schedule('0 9,21 * * *', () => {
        fetchAIJobs(100); // Fetch/Update all active targets
    });

    // 5. CLEANUP: Remove expired jobs daily at 01:00 AM
    cron.schedule('0 1 * * *', () => {
        const { cleanupExpiredJobs } = require('../services/jobFetcher');
        cleanupExpiredJobs();
    });

    // Run on startup for demo purposes (Staggered)
    console.log('Scheduler initialized.');

    setTimeout(() => {
        console.log('🚀 Triggering initial startup fetch...');
        fetchVerifiedJobs(); // Fast
        // fetchAIJobs(2); // Slow, uncomment for demo if needed
    }, 5000);
};
