import Parser from 'rss-parser'; // You need to install this: npm install rss-parser
import pool from '../config/db';
import { createArticle, Article } from '../models/articleModel';

const parser = new Parser();

export const fetchExternalContent = async () => {
    console.log('🔄 Starting Real Content Aggregation Trigger...');

    try {
        // 1. Get Sources
        const sourcesRes = await pool.query('SELECT * FROM feed_sources');
        const sources = sourcesRes.rows;

        if (sources.length === 0) {
            console.log('⚠️ No feed sources found.');
            return;
        }

        let newCount = 0;

        for (const source of sources) {
            console.log(`📡 Fetching from ${source.name} (${source.url})...`);

            try {
                const feed = await parser.parseURL(source.url);

                for (const item of feed.items) {
                    // Basic validation
                    if (!item.title || !item.link) continue;

                    // Map RSS item to Article model
                    // Note: We try to extract an image if possible, or use a default
                    const article: Article = {
                        title: item.title,
                        summary: item.contentSnippet?.substring(0, 200) + '...' || item.content?.substring(0, 200) + '...' || '',
                        content: item.content || item.contentSnippet || '',
                        image_url: extractImage(item.content) || 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&q=80&w=1000', // Fallback image
                        source_url: item.link,
                        category: determineCategory(item.title, item.categories),
                        tags: item.categories || [],
                        published_at: item.isoDate ? new Date(item.isoDate) : new Date()
                    };

                    try {
                        const saved = await createArticle(article);
                        if (saved) newCount++;
                    } catch (err) {
                        // Likely duplicate source_url, ignore
                    }
                }
            } catch (err) {
                console.error(`❌ Failed to fetch/parse ${source.name}:`, err);
            }
        }

        // Update last fetched time
        await pool.query('UPDATE feed_sources SET last_fetched_at = NOW()');

        console.log(`✅ Aggregation Complete. Added ${newCount} new articles.`);

    } catch (error) {
        console.error('❌ Aggregation Fatal Error:', error);
    }
};

// Helper: Try to find an image tag in HTML content
function extractImage(html?: string): string | undefined {
    if (!html) return undefined;
    const match = html.match(/<img[^>]+src="([^">]+)"/);
    return match ? match[1] : undefined;
}

// Helper: Simple keyword matching for categories
function determineCategory(title: string, tags?: string[]): string {
    const text = (title + ' ' + (tags?.join(' ') || '')).toLowerCase();

    if (text.includes('intern') || text.includes('internship')) return 'Internship';
    if (text.includes('hackathon') || text.includes('challenge')) return 'Hackathon';
    if (text.includes('remote') || text.includes('wfh')) return 'Remote Jobs';
    if (text.includes('job') || text.includes('hiring') || text.includes('opening')) return 'Job';
    if (text.includes('software') || text.includes('developer')) return 'Software Engineering';

    return 'Career Advice'; // Default
}
