
import { Request, Response } from 'express';
import pool from '../config/db';

interface AuthRequest extends Request {
    user?: any;
}

export const getDashboardStats = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const userCount = await pool.query('SELECT COUNT(*) FROM users');
        const jobCount = await pool.query('SELECT COUNT(*) FROM jobs');
        const articleCount = await pool.query('SELECT COUNT(*) FROM articles');
        const applicationCount = await pool.query('SELECT COUNT(*) FROM user_applications');

        res.json({
            users: parseInt(userCount.rows[0].count),
            jobs: parseInt(jobCount.rows[0].count),
            articles: parseInt(articleCount.rows[0].count),
            applications: parseInt(applicationCount.rows[0].count),
        });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const getAllUsers = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const users = await pool.query('SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC');
        res.json(users.rows);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteUser = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        await pool.query('DELETE FROM users WHERE id = $1', [id]);
        res.json({ message: 'User deleted' });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};
