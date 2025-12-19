
import { Request, Response } from 'express';
import pool from '../config/db';

interface AuthRequest extends Request {
    user?: any;
}

export const getCertifications = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        if (!req.user) {
            res.status(401).json({ message: 'Not authorized' });
            return;
        }
        const result = await pool.query(
            'SELECT * FROM user_certifications WHERE user_id = $1 ORDER BY issue_date DESC',
            [req.user.id]
        );
        res.json(result.rows);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const addCertification = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        if (!req.user) {
            res.status(401).json({ message: 'Not authorized' });
            return;
        }
        const { name, issuer, issue_date, expiry_date, credential_url } = req.body;

        const result = await pool.query(
            `INSERT INTO user_certifications (user_id, name, issuer, issue_date, expiry_date, credential_url)
             VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
            [req.user.id, name, issuer, issue_date, expiry_date, credential_url]
        );
        res.status(201).json(result.rows[0]);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const updateCertification = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const { name, issuer, issue_date, expiry_date, credential_url } = req.body;

        const result = await pool.query(
            `UPDATE user_certifications 
             SET name = $1, issuer = $2, issue_date = $3, expiry_date = $4, credential_url = $5
             WHERE id = $6 RETURNING *`,
            [name, issuer, issue_date, expiry_date, credential_url, id]
        );
        res.json(result.rows[0]);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteCertification = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        await pool.query('DELETE FROM user_certifications WHERE id = $1', [id]);
        res.json({ message: 'Certification deleted' });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};
