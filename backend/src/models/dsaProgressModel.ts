
import pool from '../config/db';

export const toggleProblemStatus = async (userId: number, slug: string, status: string) => {
    // If status is COMPLETED, set completed_at
    const completedAt = status === 'COMPLETED' ? new Date() : null;

    const query = `
        INSERT INTO user_dsa_progress (user_id, problem_slug, status, completed_at)
        VALUES ($1, $2, $3, $4)
        ON CONFLICT (user_id, problem_slug) 
        DO UPDATE SET status = $3, completed_at = CASE WHEN $3 = 'COMPLETED' THEN NOW() ELSE NULL END
        RETURNING *
    `;
    const result = await pool.query(query, [userId, slug, status, completedAt]);
    return result.rows[0];
};

export const getUserProgress = async (userId: number) => {
    const query = `
        SELECT 
            COUNT(*) FILTER (WHERE status = 'COMPLETED') as total_solved,
            COUNT(*) FILTER (WHERE status = 'COMPLETED' AND p.difficulty = 'Easy') as easy_solved,
            COUNT(*) FILTER (WHERE status = 'COMPLETED' AND p.difficulty = 'Medium') as medium_solved,
            COUNT(*) FILTER (WHERE status = 'COMPLETED' AND p.difficulty = 'Hard') as hard_solved
        FROM user_dsa_progress up
        JOIN dsa_problems p ON up.problem_slug = p.slug
        WHERE up.user_id = $1
    `;
    const result = await pool.query(query, [userId]);
    return result.rows[0];
};

export const getUserProblemStatuses = async (userId: number) => {
    const query = `
        SELECT problem_slug, status 
        FROM user_dsa_progress 
        WHERE user_id = $1
    `;
    const result = await pool.query(query, [userId]);
    return result.rows; // Returns array of { problem_slug, status }
};
