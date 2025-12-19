
import { Request, Response } from 'express';
import pool from '../config/db';

// Create Table Migration
export const migrateApplications = async (req: Request, res: Response): Promise<void> => {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS user_applications (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                user_id INT REFERENCES users(id) ON DELETE CASCADE,
                job_id INT REFERENCES jobs(id) ON DELETE SET NULL,
                company_name VARCHAR(255) NOT NULL,
                job_title VARCHAR(255) NOT NULL,
                status VARCHAR(50) DEFAULT 'Applied',
                location VARCHAR(255),
                applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                source VARCHAR(50) DEFAULT 'TalentID',
                external_link TEXT,
                notes TEXT
            );
        `);
        res.json({ message: 'User applications table created successfully' });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

// Get all applications for a user with stats
export const getApplications = async (req: Request, res: Response): Promise<void> => {
    try {
        const userId = (req as any).user.id;

        const appsResult = await pool.query(`
            SELECT * FROM user_applications 
            WHERE user_id = $1 
            ORDER BY applied_at DESC
        `, [userId]);

        const statsResult = await pool.query(`
            SELECT 
                COUNT(*) as total,
                COUNT(*) FILTER (WHERE status = 'Applied') as applied,
                COUNT(*) FILTER (WHERE status = 'Interview') as interview,
                COUNT(*) FILTER (WHERE status = 'Assessment') as assessment,
                COUNT(*) FILTER (WHERE status = 'Offer') as offer,
                COUNT(*) FILTER (WHERE status = 'Rejected') as rejected,
                COUNT(*) FILTER (WHERE status = 'Saved') as saved,
                COUNT(*) FILTER (WHERE status = 'Withdrawn') as withdrawn
            FROM user_applications
            WHERE user_id = $1
        `, [userId]);

        res.json({
            applications: appsResult.rows,
            stats: statsResult.rows[0]
        });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

// Add a new application
export const addApplication = async (req: Request, res: Response): Promise<void> => {
    try {
        const userId = (req as any).user.id;
        const { job_id, company_name, job_title, status, location, source, external_link, notes, applied_at } = req.body;

        const result = await pool.query(`
            INSERT INTO user_applications 
            (user_id, job_id, company_name, job_title, status, location, source, external_link, notes, applied_at)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
            RETURNING *
        `, [
            userId,
            job_id || null,
            company_name,
            job_title,
            status || 'Applied',
            location,
            source || 'TalentID',
            external_link,
            notes,
            applied_at || new Date() // Use provided date or now
        ]);

        res.status(201).json(result.rows[0]);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

// Update application status
export const updateApplicationStatus = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const result = await pool.query(`
            UPDATE user_applications 
            SET status = $1, updated_at = CURRENT_TIMESTAMP
            WHERE id = $2
            RETURNING *
        `, [status, id]);

        if (result.rows.length === 0) {
            res.status(404).json({ message: 'Application not found' });
            return;
        }

        res.json(result.rows[0]);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

// Delete application
export const deleteApplication = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const result = await pool.query('DELETE FROM user_applications WHERE id = $1 RETURNING *', [id]);

        if (result.rows.length === 0) {
            res.status(404).json({ message: 'Application not found' });
            return;
        }

        res.json({ message: 'Application deleted successfully' });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};
