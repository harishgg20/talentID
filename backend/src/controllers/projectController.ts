
import { Request, Response } from 'express';
import pool from '../config/db';

interface AuthRequest extends Request {
    user?: any;
}

export const getProjects = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        if (!req.user) {
            res.status(401).json({ message: 'Not authorized' });
            return;
        }
        const result = await pool.query(
            'SELECT * FROM user_projects WHERE user_id = $1 ORDER BY start_date DESC',
            [req.user.id]
        );
        res.json(result.rows);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const addProject = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        if (!req.user) {
            res.status(401).json({ message: 'Not authorized' });
            return;
        }
        const { title, description, tags, start_date, end_date, link, github_link } = req.body;

        const result = await pool.query(
            `INSERT INTO user_projects (user_id, title, description, tags, start_date, end_date, link, github_link)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
            [req.user.id, title, description, tags, start_date, end_date, link, github_link]
        );
        res.status(201).json(result.rows[0]);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const updateProject = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const { title, description, tags, start_date, end_date, link, github_link } = req.body;

        const result = await pool.query(
            `UPDATE user_projects 
             SET title = $1, description = $2, tags = $3, start_date = $4, end_date = $5, link = $6, github_link = $7
             WHERE id = $8 RETURNING *`,
            [title, description, tags, start_date, end_date, link, github_link, id]
        );
        res.json(result.rows[0]);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteProject = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        await pool.query('DELETE FROM user_projects WHERE id = $1', [id]);
        res.json({ message: 'Project deleted' });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};
