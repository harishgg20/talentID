
import { Request, Response } from 'express';
import pool from '../config/db';

interface AuthRequest extends Request {
    user?: any;
}

export const getSkills = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        if (!req.user) {
            res.status(401).json({ message: 'Not authorized' });
            return;
        }
        const result = await pool.query(
            'SELECT * FROM user_skills WHERE user_id = $1 ORDER BY created_at DESC',
            [req.user.id]
        );
        res.json(result.rows);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const addSkill = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        if (!req.user) {
            res.status(401).json({ message: 'Not authorized' });
            return;
        }
        const { category, skills } = req.body;

        const result = await pool.query(
            `INSERT INTO user_skills (user_id, category, skills)
             VALUES ($1, $2, $3) RETURNING *`,
            [req.user.id, category, skills]
        );
        res.status(201).json(result.rows[0]);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const updateSkill = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const { category, skills } = req.body;

        const result = await pool.query(
            `UPDATE user_skills 
             SET category = $1, skills = $2
             WHERE id = $3 RETURNING *`,
            [category, skills, id]
        );
        res.json(result.rows[0]);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteSkill = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        await pool.query('DELETE FROM user_skills WHERE id = $1', [id]);
        res.json({ message: 'Skill deleted' });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};
