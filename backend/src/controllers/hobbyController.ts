
import { Request, Response } from 'express';
import pool from '../config/db';

interface AuthRequest extends Request {
    user?: any;
}

export const getHobbies = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        if (!req.user) {
            res.status(401).json({ message: 'Not authorized' });
            return;
        }
        const result = await pool.query(
            'SELECT * FROM user_hobbies WHERE user_id = $1 ORDER BY created_at DESC',
            [req.user.id]
        );
        res.json(result.rows);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const addHobby = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        if (!req.user) {
            res.status(401).json({ message: 'Not authorized' });
            return;
        }
        const { names } = req.body; // Expecting an array of hobby names

        if (!names || !Array.isArray(names)) {
            res.status(400).json({ message: 'Invalid input. Expected an array of hobby names.' });
            return;
        }

        const insertedHobbies = [];
        for (const name of names) {
            const result = await pool.query(
                `INSERT INTO user_hobbies (user_id, name)
                 VALUES ($1, $2) RETURNING *`,
                [req.user.id, name.trim()]
            );
            insertedHobbies.push(result.rows[0]);
        }

        res.status(201).json(insertedHobbies);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteHobby = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        await pool.query('DELETE FROM user_hobbies WHERE id = $1', [id]);
        res.json({ message: 'Hobby deleted' });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};
