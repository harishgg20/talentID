
import { Request, Response } from 'express';
import { getAllProblems, getDSAStats } from '../models/dsaModel';
import pool from '../config/db';



export const getProblemBySlug = async (req: Request, res: Response): Promise<void> => {
    try {
        const { slug } = req.params;
        const { getProblemBySlug, updateProblemDetails } = require('../models/dsaModel');
        const { fetchProblemContent } = require('../services/leetcodeScraper');

        let problem = await getProblemBySlug(slug);

        if (!problem) {
            res.status(404).json({ message: 'Problem not found' });
            return;
        }

        // Lazy Fetch if content OR hints are missing
        if (!problem.content || problem.content.length < 50 || !problem.hints || problem.hints.length === 0) {
            console.log(`⚠️ Problem content/hints missing for ${slug}. Triggering lazy fetch...`);
            const fetchedData = await fetchProblemContent(slug);

            if (fetchedData && fetchedData.content) {
                console.log(`✅ Analyzed fetched data. Updating DB...`);
                // Update DB with new content, hints, and starter code
                problem = await updateProblemDetails(
                    slug,
                    fetchedData.content,
                    fetchedData.hints,
                    fetchedData.starterCode,
                    fetchedData.solution
                );
            }
        }

        res.json(problem);
    } catch (error: any) {
        console.error("Error in getProblemBySlug:", error);
        res.status(500).json({ message: error.message });
    }
};

export const getProblems = async (req: Request, res: Response): Promise<void> => {
    try {
        const { difficulty, company, search, page, limit, topic } = req.query;
        const pageNum = page ? parseInt(page as string) : 1;
        const limitNum = limit ? parseInt(limit as string) : 50;
        const offset = (pageNum - 1) * limitNum;

        const { problems, total } = await getAllProblems(
            difficulty as string,
            company as string,
            search as string,
            limitNum,
            offset,
            topic as string
        );

        res.json({
            problems,
            total,
            page: pageNum,
            totalPages: Math.ceil(total / limitNum)
        });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const getStats = async (req: Request, res: Response): Promise<void> => {
    try {
        const stats = await getDSAStats();
        res.json(stats);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const getTopics = async (req: Request, res: Response): Promise<void> => {
    try {
        const { getTopicsStats } = require('../models/dsaModel');
        const topics = await getTopicsStats();
        res.json(topics);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const getCompanies = async (req: Request, res: Response): Promise<void> => {
    try {
        const { getCompanyStats } = require('../models/dsaModel');
        const companies = await getCompanyStats();
        res.json(companies);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const toggleStatus = async (req: Request, res: Response): Promise<void> => {
    try {
        const { userId, slug, status } = req.body;
        // In a real app, userId comes from req.user
        const { toggleProblemStatus } = require('../models/dsaProgressModel');
        const result = await toggleProblemStatus(userId || 1, slug, status); // Default userId 1 for dev
        res.json(result);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const getUserStats = async (req: Request, res: Response): Promise<void> => {
    try {
        const userId = 1; // Default for dev
        const { getUserProgress, getUserProblemStatuses } = require('../models/dsaProgressModel');
        const stats = await getUserProgress(userId);
        const statuses = await getUserProblemStatuses(userId);
        res.json({ stats, statuses });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const migrateSheets = async (req: Request, res: Response): Promise<void> => {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS dsa_sheets (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                title VARCHAR(255) NOT NULL,
                slug VARCHAR(255) UNIQUE NOT NULL,
                description TEXT,
                author VARCHAR(100) DEFAULT 'TalentID',
                type VARCHAR(50) DEFAULT 'Official',
                tags TEXT[],
                created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS dsa_sheet_problems (
                sheet_id UUID REFERENCES dsa_sheets(id) ON DELETE CASCADE,
                problem_slug VARCHAR(255) REFERENCES dsa_problems(slug) ON DELETE CASCADE,
                order_index INT,
                PRIMARY KEY (sheet_id, problem_slug)
            );

            CREATE TABLE IF NOT EXISTS user_dsa_progress (
                user_id INT REFERENCES users(id) ON DELETE CASCADE,
                problem_slug VARCHAR(255) REFERENCES dsa_problems(slug) ON DELETE CASCADE,
                status VARCHAR(20) DEFAULT 'TODO',
                notes TEXT,
                completed_at TIMESTAMP,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                PRIMARY KEY (user_id, problem_slug)
            );
        `);
        res.json({ message: 'Migration successful' });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};


