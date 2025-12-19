import pool from '../config/db';

export interface DSAProblem {
    id?: number;
    title: string;
    slug: string;
    difficulty: string;
    tags: string[];
    companies: string[];
    platform: string;
    url: string;
    acceptance_rate: number;
    content?: string;
    examples?: any[];
    video_id?: string;
    last_fetched_at?: Date;
    hints?: string[];
    starter_code?: string;
    solution?: string;
}

export const getAllProblems = async (difficulty?: string, company?: string, search?: string, limit = 50, offset = 0, topic?: string): Promise<{ problems: DSAProblem[], total: number }> => {
    let query = 'SELECT * FROM dsa_problems WHERE 1=1';
    let countQuery = 'SELECT COUNT(*) FROM dsa_problems WHERE 1=1';
    const params: (string | number)[] = [];

    if (difficulty && difficulty !== 'All') {
        params.push(difficulty);
        query += ` AND difficulty = $${params.length}`;
        countQuery += ` AND difficulty = $${params.length}`;
    }

    if (company) {
        params.push(company);
        query += ` AND $${params.length} = ANY(companies)`;
        countQuery += ` AND $${params.length} = ANY(companies)`;
    }

    if (search) {
        params.push(`%${search}%`);
        query += ` AND title ILIKE $${params.length}`;
        countQuery += ` AND title ILIKE $${params.length}`;
    }

    if (topic) {
        params.push(topic);
        query += ` AND $${params.length} = ANY(tags)`;
        countQuery += ` AND $${params.length} = ANY(tags)`;
    }

    query += ' ORDER BY id ASC LIMIT $' + (params.length + 1) + ' OFFSET $' + (params.length + 2);

    const countRes = await pool.query(countQuery, params);
    const res = await pool.query(query, [...params, limit, offset]);

    return {
        problems: res.rows,
        total: parseInt(countRes.rows[0].count, 10)
    };
};

export const getDSAStats = async () => {
    const totalRes = await pool.query('SELECT COUNT(*) FROM dsa_problems');
    const easyRes = await pool.query("SELECT COUNT(*) FROM dsa_problems WHERE difficulty = 'Easy'");
    const mediumRes = await pool.query("SELECT COUNT(*) FROM dsa_problems WHERE difficulty = 'Medium'");
    const hardRes = await pool.query("SELECT COUNT(*) FROM dsa_problems WHERE difficulty = 'Hard'");

    return {
        total: parseInt(totalRes.rows[0].count, 10),
        easy: parseInt(easyRes.rows[0].count, 10),
        medium: parseInt(mediumRes.rows[0].count, 10),
        hard: parseInt(hardRes.rows[0].count, 10)
    };
};

export const getTopicsStats = async () => {
    // Unnest tags and count occurences
    const query = `
        SELECT t.tag as name, COUNT(*) as count 
        FROM dsa_problems, UNNEST(tags) as t(tag) 
        GROUP BY t.tag 
        ORDER BY count DESC
    `;
    const result = await pool.query(query);
    return result.rows;
};


export const getCompanyStats = async () => {
    // Unnest company tags and count occurences
    const query = `
        SELECT t.company as name, COUNT(*) as count 
        FROM dsa_problems, UNNEST(companies) as t(company) 
        GROUP BY t.company 
        ORDER BY count DESC
    `;
    const result = await pool.query(query);
    return result.rows;
};

export const getProblemBySlug = async (slug: string): Promise<DSAProblem | null> => {
    const result = await pool.query('SELECT * FROM dsa_problems WHERE slug = $1', [slug]);
    return result.rows[0] || null;
};

export const updateProblemDetails = async (slug: string, content: string, hints: string[], starterCode: string, solution?: string) => {
    const query = `
        UPDATE dsa_problems 
        SET content = $1, hints = $2, starter_code = $3, solution = $4, last_fetched_at = NOW() 
        WHERE slug = $5
        RETURNING *;
    `;
    const res = await pool.query(query, [content, hints, starterCode, solution, slug]);
    return res.rows[0];
};
