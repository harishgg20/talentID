
import { Request, Response } from 'express';
import pool from '../config/db';

interface AuthRequest extends Request {
    user?: any;
}

export const getEducation = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        if (!req.user) {
            res.status(401).json({ message: 'Not authorized' });
            return;
        }
        const result = await pool.query(
            'SELECT * FROM user_education WHERE user_id = $1 ORDER BY start_date DESC',
            [req.user.id]
        );
        res.json(result.rows);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const addEducation = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        if (!req.user) {
            res.status(401).json({ message: 'Not authorized' });
            return;
        }
        const { institution, degree, field_of_study, education_type, board, start_date, end_date, score } = req.body;

        const result = await pool.query(
            `INSERT INTO user_education (user_id, institution, degree, field_of_study, education_type, board, start_date, end_date, score)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *`,
            [req.user.id, institution, degree, field_of_study, education_type, board, start_date, end_date, score]
        );
        res.status(201).json(result.rows[0]);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const updateEducation = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const { institution, degree, field_of_study, education_type, board, start_date, end_date, score } = req.body;

        const result = await pool.query(
            `UPDATE user_education 
             SET institution = $1, degree = $2, field_of_study = $3, education_type = $4, board = $5, start_date = $6, end_date = $7, score = $8
             WHERE id = $9 RETURNING *`,
            [institution, degree, field_of_study, education_type, board, start_date, end_date, score, id]
        );
        res.json(result.rows[0]);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteEducation = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        await pool.query('DELETE FROM user_education WHERE id = $1', [id]);
        res.json({ message: 'Education record deleted' });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};
