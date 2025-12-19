
import { Request, Response } from 'express';
import pool from '../config/db';

interface AuthRequest extends Request {
    user?: any;
}

export const getSavedJobs = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        if (!req.user) {
            res.status(401).json({ message: 'Not authorized' });
            return;
        }
        const result = await pool.query(
            'SELECT * FROM saved_jobs WHERE user_id = $1 ORDER BY created_at DESC',
            [req.user.id]
        );
        res.json(result.rows);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const saveJob = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        if (!req.user) {
            res.status(401).json({ message: 'Not authorized' });
            return;
        }
        const { job_title, company, location, salary, job_link } = req.body;

        const result = await pool.query(
            `INSERT INTO saved_jobs (user_id, job_title, company, location, salary, job_link)
             VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
            [req.user.id, job_title, company, location, salary, job_link]
        );
        res.status(201).json(result.rows[0]);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteSavedJob = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        await pool.query('DELETE FROM saved_jobs WHERE id = $1', [id]);
        res.json({ message: 'Saved job removed' });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};
