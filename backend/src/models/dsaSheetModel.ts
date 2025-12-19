
import pool from '../config/db';

export interface DSASheet {
    id: string;
    title: string;
    slug: string;
    description: string;
    author: string;
    type: 'Official' | 'Public' | 'Community';
    tags: string[];
    problem_count?: number; // Calculated field
    created_at: Date;
}

export const getAllSheets = async (type?: string): Promise<DSASheet[]> => {
    let query = `
        SELECT s.*, CAST(COUNT(sp.problem_slug) AS INTEGER) as problem_count
        FROM dsa_sheets s
        LEFT JOIN dsa_sheet_problems sp ON s.id = sp.sheet_id
    `;

    const params: any[] = [];
    if (type) {
        query += ` WHERE s.type = $1`;
        params.push(type);
    }

    query += ` GROUP BY s.id ORDER BY s.created_at DESC`;

    const result = await pool.query(query, params);
    return result.rows;
};

export const getSheetBySlug = async (slug: string): Promise<DSASheet | null> => {
    const query = `SELECT * FROM dsa_sheets WHERE slug = $1`;
    const result = await pool.query(query, [slug]);
    return result.rows[0] || null;
};

export const getSheetProblems = async (sheetId: string) => {
    const query = `
        SELECT p.* 
        FROM dsa_problems p
        JOIN dsa_sheet_problems sp ON p.slug = sp.problem_slug
        WHERE sp.sheet_id = $1
        ORDER BY sp.order_index ASC
    `;
    const result = await pool.query(query, [sheetId]);
    return result.rows;
};

export const createSheet = async (sheet: Partial<DSASheet>) => {
    const query = `
        INSERT INTO dsa_sheets (title, slug, description, author, type, tags)
        VALUES ($1, $2, $3, $4, $5, $6)
        ON CONFLICT (slug) DO NOTHING
        RETURNING *
    `;
    const values = [
        sheet.title,
        sheet.slug,
        sheet.description,
        sheet.author,
        sheet.type,
        sheet.tags
    ];
    const result = await pool.query(query, values);
    return result.rows[0];
};

export const addProblemToSheet = async (sheetId: string, problemSlug: string, orderIndex: number) => {
    const query = `
        INSERT INTO dsa_sheet_problems (sheet_id, problem_slug, order_index)
        VALUES ($1, $2, $3)
        ON CONFLICT (sheet_id, problem_slug) DO NOTHING
    `;
    await pool.query(query, [sheetId, problemSlug, orderIndex]);
};
