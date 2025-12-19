
import puppeteer from 'puppeteer';
import { GoogleGenerativeAI } from '@google/generative-ai';
import pool from '../config/db';
import dotenv from 'dotenv';

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

interface ScrapedJob {
    title: string;
    location: string;
    apply_url: string;
}

export const fetchAIJobs = async (batchSize: number = 5) => {
    if (!process.env.GEMINI_API_KEY) {
        console.error('❌ GEMINI_API_KEY is missing. Skipping AI fetch.');
        return;
    }

    console.log('🤖 Starting AI Smart Scraper...');

    // Get target companies that haven't been scraped recently
    // We prioritize those checked longest ago
    const client = await pool.connect();
    try {
        const result = await client.query(`
            SELECT * FROM company_targets 
            WHERE is_active = TRUE 
            ORDER BY last_scraped_at ASC NULLS FIRST 
            LIMIT $1
        `, [batchSize]);

        const companies = result.rows;

        if (companies.length === 0) {
            console.log('No active companies to scrape.');
            return;
        }

        const browser = await puppeteer.launch({
            headless: true,
            args: ['--no-sandbox', '--disable-setuid-sandbox']
        });

        for (const company of companies) {
            console.log(`Processing ${company.name} (${company.careers_url})...`);
            try {
                const page = await browser.newPage();
                // Set reasonable timeout and user agent
                await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36');
                await page.goto(company.careers_url, { waitUntil: 'networkidle2', timeout: 60000 });

                // Scroll to load lazy content
                await autoScroll(page);

                // Extract text content (safely)
                const pageContent = await page.evaluate(() => {
                    // Remove scripts, styles, etc.
                    const scripts = document.querySelectorAll('script, style, noscript');
                    scripts.forEach(s => s.remove());
                    return document.body.innerText.substring(0, 20000); // Limit context window
                });

                await page.close();

                // Hashing + De-duplication Logic
                const crypto = require('crypto');
                const contentHash = crypto.createHash('md5').update(pageContent).digest('hex');

                if (company.last_content_hash === contentHash) {
                    console.log(`   - Content unchanged (Hash: ${contentHash.substring(0, 8)}). Skipping AI processing.`);
                    await client.query('UPDATE company_targets SET last_scraped_at = NOW() WHERE id = $1', [company.id]);
                    continue;
                }

                // Call Gemini
                console.log(`   - Analyzing with Gemini (Deep Extraction)...`);
                const model = genAI.getGenerativeModel({ model: "gemini-pro" });
                const prompt = `
                    You are a High-Level Recruitment Data Analyst.
                    Analyze the following text content from a company's career page (${company.careers_url}).
                    Extract a list of job openings in valid JSON format with detailed metadata.
                    
                    Rules:
                    1. Output ONLY a valid JSON array. No markdown.
                    2. Schema per job: 
                       {
                         "title": "string",
                         "location": "string",
                         "apply_url": "string (or null)",
                         "hr_contact": "string (email/phone/name if mentioned, else null)",
                         "deadline": "ISO-8601 date string (if mentioned, else null)",
                         "posted_date": "ISO-8601 date string (if mentioned, else null)"
                       }
                    3. If no specific HR contact is found for a job, look for general page contacts (e.g. "careers@company.com").
                    4. If no jobs are visibly listed, return empty array [].
                    5. Prioritize Tech/Engineering roles but include all valid openings.
                    
                    Content:
                    ${pageContent}
                `;

                const result = await model.generateContent(prompt);
                const response = result.response;
                const text = response.text();

                // Clean markdown if present
                const cleanJson = text.replace(/```json/g, '').replace(/```/g, '').trim();

                let jobs: any[] = [];
                try {
                    jobs = JSON.parse(cleanJson);
                } catch (e) {
                    console.error(`   - Failed to parse Gemini response for ${company.name}`);
                    continue;
                }

                console.log(`   - Found ${jobs.length} jobs.`);

                // Store Jobs
                for (const job of jobs) {
                    // Basic validation
                    if (!job.title) continue;

                    // Construct a valid URL if partial
                    let finalUrl = job.apply_url;
                    if (finalUrl && !finalUrl.startsWith('http')) {
                        try {
                            finalUrl = new URL(finalUrl, company.careers_url).href;
                        } catch (e) {
                            finalUrl = company.careers_url; // Fallback
                        }
                    }
                    if (!finalUrl) finalUrl = company.careers_url;

                    await client.query(`
                        INSERT INTO jobs (title, company, location, source_url, apply_link, hr_contact, deadline, posted_date, is_verified, verification_status, last_checked_at)
                        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, TRUE, 'AI_VERIFIED', NOW())
                        ON CONFLICT (source_url) DO UPDATE SET 
                            updated_at = NOW(),
                            hr_contact = COALESCE(EXCLUDED.hr_contact, jobs.hr_contact),
                            deadline = COALESCE(EXCLUDED.deadline, jobs.deadline)
                     `, [
                        job.title,
                        company.name,
                        job.location || 'Remote/Unknown',
                        finalUrl,
                        finalUrl,
                        job.hr_contact,
                        job.deadline,
                        job.posted_date
                    ]);
                }

                // Update company timestamp AND Hash
                await client.query('UPDATE company_targets SET last_scraped_at = NOW(), last_content_hash = $1 WHERE id = $2', [contentHash, company.id]);

            } catch (err) {
                console.error(`❌ Error scraping ${company.name}:`, err);
            }
        }

        await browser.close();
        console.log('🤖 AI Fetch cycle complete.');

    } catch (error) {
        console.error('Fatal AI Scraper Error:', error);
    } finally {
        client.release();
    }
};

async function autoScroll(page: any) {
    await page.evaluate(async () => {
        await new Promise<void>((resolve) => {
            let totalHeight = 0;
            const distance = 100;
            const timer = setInterval(() => {
                const scrollHeight = document.body.scrollHeight;
                window.scrollBy(0, distance);
                totalHeight += distance;

                if (totalHeight >= scrollHeight - window.innerHeight || totalHeight > 5000) {
                    clearInterval(timer);
                    resolve();
                }
            }, 100);
        });
    });
}
