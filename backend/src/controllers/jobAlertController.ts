
import { Request, Response } from 'express';
import pool from '../config/db';

interface AuthRequest extends Request {
    user?: any;
}

export const getJobAlerts = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        if (!req.user) {
            res.status(401).json({ message: 'Not authorized' });
            return;
        }
        const result = await pool.query(
            'SELECT * FROM job_alerts WHERE user_id = $1 ORDER BY created_at DESC',
            [req.user.id]
        );
        res.json(result.rows);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const addJobAlert = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        if (!req.user) {
            res.status(401).json({ message: 'Not authorized' });
            return;
        }
        const { keywords, location, frequency } = req.body;

        const result = await pool.query(
            `INSERT INTO job_alerts (user_id, keywords, location, frequency)
             VALUES ($1, $2, $3, $4) RETURNING *`,
            [req.user.id, keywords, location, frequency || 'daily']
        );
        res.status(201).json(result.rows[0]);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteJobAlert = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        await pool.query('DELETE FROM job_alerts WHERE id = $1', [id]);
        res.json({ message: 'Job alert deleted' });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};
