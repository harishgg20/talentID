import pool from '../config/db';

export interface Article {
    id?: number;
    title: string;
    summary: string;
    content?: string; // Optional for external links
    image_url?: string;
    source_url: string;
    category: string;
    tags?: string[];
    published_at: Date;
    created_at?: Date;
}

export const createArticle = async (article: Article): Promise<Article> => {
    const { title, summary, content, image_url, source_url, category, tags, published_at } = article;
    const result = await pool.query(
        `INSERT INTO articles (title, summary, content, image_url, source_url, category, tags, published_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
         ON CONFLICT (source_url) DO NOTHING
         RETURNING *`,
        [title, summary, content, image_url, source_url, category, tags, published_at]
    );
    return result.rows[0];
};

export const getAllArticles = async (category?: string, search?: string, limit = 20, offset = 0): Promise<{ articles: Article[], total: number }> => {
    let query = 'SELECT * FROM articles WHERE 1=1';
    let countQuery = 'SELECT COUNT(*) FROM articles WHERE 1=1';
    const params: (string | number)[] = [];

    if (category && category !== 'all') {
        params.push(category);
        query += ` AND category = $${params.length}`;
        countQuery += ` AND category = $${params.length}`;
    }

    if (search) {
        params.push(`%${search}%`);
        query += ` AND (title ILIKE $${params.length} OR summary ILIKE $${params.length})`;
        countQuery += ` AND (title ILIKE $${params.length} OR summary ILIKE $${params.length})`;
    }

    query += ' ORDER BY published_at DESC LIMIT $' + (params.length + 1) + ' OFFSET $' + (params.length + 2);

    // Execute count first
    const countRes = await pool.query(countQuery, params);

    // Execute data fetch
    const res = await pool.query(query, [...params, limit, offset]);

    return {
        articles: res.rows,
        total: parseInt(countRes.rows[0].count, 10)
    };
};

export const getArticleById = async (id: number): Promise<Article | null> => {
    const result = await pool.query('SELECT * FROM articles WHERE id = $1', [id]);
    return result.rows[0] || null;
};
