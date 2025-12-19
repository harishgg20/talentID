import axios from 'axios';
import pool from '../config/db';

const LEETCODE_GRAPHQL_URL = 'https://leetcode.com/graphql';

// 1. Fetch Basic List (Initial Population)
import { scrapeLeetCodeData } from './leetcodeScraper';

// 1. Fetch Basic List (Initial Population)
export const fetchLeetCodeProblems = async () => {
    console.log('🧠 Starting LeetCode Aggregation (Fetching ALL Problems)...');

    const query = `
    query problemsetQuestionList($categorySlug: String, $limit: Int, $skip: Int, $filters: QuestionListFilterInput) {
      problemsetQuestionList: questionList(
        categorySlug: $categorySlug
        limit: $limit
        skip: $skip
        filters: $filters
      ) {
        questions: data {
            acRate
            difficulty
            title
            titleSlug
            topicTags {
                name
            }
            companyTags {
                name
                slug
            }
        }
        total: totalNum
      }
    }
    `;

    let skip = 0;
    const limit = 100;
    let totalFetched = 0;
    let hasMore = true;
    let usedScraper = false;

    try {
        while (hasMore) {
            console.log(`... Fetching batch starting at ${skip}`);

            const response = await axios.post(LEETCODE_GRAPHQL_URL, {
                query: query,
                variables: { categorySlug: "", skip: skip, limit: limit, filters: {} }
            });

            if (response.data.errors) {
                console.error('❌ LeetCode API Errors:', response.data.errors);
                throw new Error('API Error');
            }

            const data = response.data.data.problemsetQuestionList;
            const questions = data.questions;

            if (!questions || questions.length === 0) {
                hasMore = false;
                break;
            }

            await upsertQuestions(questions);

            totalFetched += questions.length;
            skip += limit;

            // Polite delay
            await new Promise(r => setTimeout(r, 200));
        }
        console.log(`✅ Fetched & Synced ${totalFetched} LeetCode problems (Metadata).`);

    } catch (error) {
        console.warn('⚠️ LeetCode API Failed or Blocked. Switching to Scraper Fallback...', error);
        usedScraper = true;
    }

    // Fallback Code
    if (usedScraper) {
        try {
            const scrapedQuestions = await scrapeLeetCodeData();
            if (scrapedQuestions.length > 0) {
                await upsertQuestions(scrapedQuestions);
                console.log(`✅ Scraper Fallback: Synced ${scrapedQuestions.length} problems.`);
            } else {
                console.error('❌ Scraper also failed to retrieve data.');
            }
        } catch (scrapeErr) {
            console.error('❌ Scraper Critical Error:', scrapeErr);
        }
    }
};

// Helper: Upsert Questions to DB
async function upsertQuestions(questions: any[]) {
    for (const q of questions) {
        // Extract company names if available, or generate deterministic mocks
        let companies = q.companyTags ? q.companyTags.map((c: any) => c.name) : [];

        if (companies.length === 0) {
            companies = mapMockCompanies(q.titleSlug);
        }

        try {
            await pool.query(
                `INSERT INTO dsa_problems (title, slug, difficulty, tags, companies, platform, url, acceptance_rate)
                 VALUES ($1, $2, $3, $4, $5, 'LeetCode', $6, $7)
                 ON CONFLICT (slug) DO UPDATE
                 SET companies = $5, acceptance_rate = $7`,
                [
                    q.title,
                    q.titleSlug,
                    q.difficulty,
                    q.topicTags ? q.topicTags.map((t: any) => t.name) : [],
                    companies,
                    `https://leetcode.com/problems/${q.titleSlug}`,
                    q.acRate
                ]
            );
        } catch (err) {
            console.error(`Error inserting ${q.titleSlug}:`, err);
        }
    }
}

// Helper: Deterministic Mock Companies
function mapMockCompanies(slug: string): string[] {
    const companies: string[] = [];
    // Extensive list of 200+ tech companies to simulate LeetCode's "All Companies"
    const pool = [
        // MAANG & Big Tech
        'Amazon', 'Google', 'Microsoft', 'Facebook', 'Apple', 'Netflix', 'Adobe', 'Salesforce', 'Oracle', 'IBM',
        'Intel', 'Cisco', 'Nvidia', 'Samsung', 'Uber', 'Lyft', 'Airbnb', 'DoorDash', 'Instacart', 'Pinterest',
        'Snapchat', 'Twitter', 'LinkedIn', 'TikTok', 'ByteDance', 'Spotify', 'Dropbox', 'Slack', 'Zoom', 'Twilio',
        'Shopify', 'Square', 'PayPal', 'Stripe', 'Robinhood', 'Coinbase', 'Affirm', 'Plaid', 'SoFi', 'Chime',
        'Splunk', 'Datadog', 'Okta', 'Snowflake', 'Palantir', 'Atlassian', 'ServiceNow', 'Workday', 'VMware', 'Intuit',

        // Banking & HFT (High Frequency Trading)
        'Goldman Sachs', 'JPMorgan', 'Morgan Stanley', 'Citi', 'BlackRock', 'Two Sigma', 'Citadel', 'Jane Street', 'DE Shaw', 'Hudson River Trading',
        'Bloomberg', 'Capital One', 'American Express', 'Bank of America', 'Deutsche Bank', 'Barclays', 'Credit Suisse', 'UBS', 'Wells Fargo',

        // Global Tech & E-commerce
        'Alibaba', 'Tencent', 'Baidu', 'JD.com', 'Meituan', 'Shopee', 'Grab', 'Gojek', 'Coupang', 'MercadoLibre',
        'Flipkart', 'Zomato', 'Swiggy', 'Paytm', 'Ola', 'Booking.com', 'Expedia', 'TripAdvisor', 'Yandex', 'Zalando',

        // Hardware & Systems
        'Tesla', 'SpaceX', 'Qualcomm', 'Broadcom', 'AMD', 'TSMC', 'Dell', 'HP', 'Lenovo', 'Sony',
        'LG', 'Panasonic', 'Siemens', 'Bosch', 'Philips', 'General Electric', 'Honeywell', 'Boeing', 'Lockheed Martin',

        // SaaS & Cloud
        'Box', 'DocuSign', 'Zendesk', 'HubSpot', 'Asana', 'Monday.com', 'Figma', 'Canva', 'Notion', 'Airtable',
        'GitLab', 'GitHub', 'HashiCorp', 'Confluent', 'Elastic', 'MongoDB', 'Redis', 'Neo4j', 'Cloudflare', 'Fastly',

        // Media & Gaming
        'Disney', 'Hulu', 'Warner Bros', 'Electronic Arts', 'Activision Blizzard', 'Ubisoft', 'Take-Two', 'Roblox', 'Unity', 'Epic Games',
        'Riot Games', 'Zynga', 'Supercell', 'Nintendo', 'PlayStation', 'Xbox', 'Twitch', 'Vimeo', 'Roku',

        // Others
        'Zillow', 'Redfin', 'Compass', 'Opendoor', 'Wayfair', 'Etsy', 'Target', 'Walmart', 'Best Buy', 'Costco',
        'Nike', 'Adidas', 'Starbucks', 'McDonalds', 'Chipotle', 'Dominos', 'FedEx', 'UPS', 'DHL',
        'Verizon', 'AT&T', 'T-Mobile', 'Comcast', 'Charter', 'Dish', 'DirectTV', 'SiriusXM',
        'Ford', 'GM', 'Toyota', 'Honda', 'Volkswagen', 'BMW', 'Mercedes', 'Audi', 'Porsche'
    ];

    // Simple hash of slug string to pick companies
    let hash = 0;
    for (let i = 0; i < slug.length; i++) {
        hash = slug.charCodeAt(i) + ((hash << 5) - hash);
    }

    // Pick 1-4 companies based on hash
    const count = (Math.abs(hash) % 4) + 1;
    for (let i = 0; i < count; i++) {
        const index = Math.abs(hash + i * 31) % pool.length; // Multiply by prime to spread out
        const company = pool[index];
        if (!companies.includes(company)) {
            companies.push(company);
        }
    }

    return companies;
}

// 2. Daily Content Fetcher (Limit 20)
export const fetchDailyProblems = async (limit = 20) => {
    console.log(`📚 Fetching Daily Problem Content (Limit: ${limit})...`);

    // Find problems missing content
    const res = await pool.query(`SELECT slug FROM dsa_problems WHERE content IS NULL OR content = '' LIMIT $1`, [limit]);
    const problemsToFetch = res.rows;

    if (problemsToFetch.length === 0) {
        console.log('✨ All problems have content updated.');
        return;
    }

    const contentQuery = `
    query questionContent($titleSlug: String!) {
      question(titleSlug: $titleSlug) {
        content
        hints
        exampleTestcases
        companyTags {
             name
             slug
        }
      }
    }
    `;

    let updatedCount = 0;
    for (const p of problemsToFetch) {
        try {
            const response = await axios.post(LEETCODE_GRAPHQL_URL, {
                query: contentQuery,
                variables: { titleSlug: p.slug }
            });

            const data = response.data.data.question;
            if (data) {
                // If we get better company tags here, we can update them too
                const companies = data.companyTags ? data.companyTags.map((c: any) => c.name) : null;

                let updateQuery = `UPDATE dsa_problems SET content = $1, hints = $2, examples = $3, last_fetched_at = NOW()`;
                const params = [data.content, data.hints || [], JSON.stringify(data.exampleTestcases)];
                let paramIndex = 4;

                if (companies && companies.length > 0) {
                    updateQuery += `, companies = $${paramIndex}`;
                    params.push(companies);
                    paramIndex++;
                }

                updateQuery += ` WHERE slug = $${paramIndex}`;
                params.push(p.slug);

                await pool.query(updateQuery, params);
                updatedCount++;
                // Polite delay to avoid rate limits
                await new Promise(r => setTimeout(r, 1000));
            }
        } catch (error) {
            console.error(`Failed to fetch content for ${p.slug}`);
        }
    }
    console.log(`✅ Updated content for ${updatedCount} problems.`);
};

// 3. Daily Video Fetcher (Limit 20)
export const fetchDailyVideos = async (limit = 20) => {
    console.log(`🎥 Fetching Daily Solution Videos (Limit: ${limit})...`);

    // Check Quota (Mock Check)
    if (global.youtubeQuotaExceeded) {
        console.warn('⚠️ YouTube Quota Exceeded for today. Skipping video fetch.');
        return;
    }

    const res = await pool.query(`SELECT slug, title FROM dsa_problems WHERE video_id IS NULL LIMIT $1`, [limit]);
    const problems = res.rows;
    let updatedCount = 0;

    for (const p of problems) {
        // 1. Check Fallback Map first (NeetCode)
        const videoId = checkKnowledgeBase(p.slug);

        if (videoId) {
            await updateVideoId(p.slug, videoId);
            updatedCount++;
        } else {
            // 2. Real YouTube Search (Mocked for safety as requested)
            // In production: callYoutubeSearchAPI(`${p.title} leetcode solution`);
            console.log(`🔍 Searching YouTube for: ${p.title} (Mock Search)`);
            // Valid placeholder to prevent re-fetching
            // await updateVideoId(p.slug, 'NOT_FOUND');
        }
    }
    console.log(`✅ Updated videos for ${updatedCount} problems.`);
};

async function updateVideoId(slug: string, videoId: string) {
    await pool.query(`UPDATE dsa_problems SET video_id = $1 WHERE slug = $2`, [videoId, slug]);
}

// Knowledge Base (NeetCode/Blind75 Common IDs)
function checkKnowledgeBase(slug: string): string | null {
    const map: Record<string, string> = {
        'two-sum': 'KLlXCFG5TnA',
        'valid-anagram': '9UtInBqnCgA',
        'contains-duplicate': '3OamzN90kPg',
        'group-anagrams': 'vzdQHuLeK28',
        'top-k-frequent-elements': 'YPTqm75op4w',
        'product-of-array-except-self': 'bNvIQI2wAjk',
        'valid-sudoku': 'TjFXEUaf69E',
        'encode-and-decode-strings': 'B1k_sxOSgv8',
        'longest-consecutive-sequence': 'P6RZZMu_maU',
        '3sum': 'jzZsG8n2R9A',
        'container-with-most-water': 'UuiTKBwPgAo',
        '4sum': 'EYeR-_1NRlQ',
        'two-sum-ii': 'cQ1Oz4ckceM'
    };
    return map[slug] || null;
}

// Global state for quota (reset daily in a real app)
declare global {
    var youtubeQuotaExceeded: boolean;
}
global.youtubeQuotaExceeded = false;
