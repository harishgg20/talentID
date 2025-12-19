
import { Request, Response } from 'express';
import pool from '../config/db';

interface AuthRequest extends Request {
    user?: any;
}

export const getExperience = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        if (!req.user) {
            res.status(401).json({ message: 'Not authorized' });
            return;
        }
        const result = await pool.query(
            'SELECT * FROM user_experience WHERE user_id = $1 ORDER BY start_date DESC',
            [req.user.id]
        );
        res.json(result.rows);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const addExperience = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        if (!req.user) {
            res.status(401).json({ message: 'Not authorized' });
            return;
        }
        const { job_title, company_name, employment_type, location, start_date, end_date, description } = req.body;

        const result = await pool.query(
            `INSERT INTO user_experience (user_id, job_title, company_name, employment_type, location, start_date, end_date, description)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
            [req.user.id, job_title, company_name, employment_type, location, start_date, end_date, description]
        );
        res.status(201).json(result.rows[0]);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const updateExperience = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const { job_title, company_name, employment_type, location, start_date, end_date, description } = req.body;

        const result = await pool.query(
            `UPDATE user_experience 
             SET job_title = $1, company_name = $2, employment_type = $3, location = $4, start_date = $5, end_date = $6, description = $7
             WHERE id = $8 RETURNING *`,
            [job_title, company_name, employment_type, location, start_date, end_date, description, id]
        );
        res.json(result.rows[0]);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteExperience = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        await pool.query('DELETE FROM user_experience WHERE id = $1', [id]);
        res.json({ message: 'Experience record deleted' });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};
