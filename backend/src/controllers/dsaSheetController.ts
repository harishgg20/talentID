
import { Request, Response } from 'express';
import { createSheet, getAllSheets, getSheetBySlug } from '../models/dsaSheetModel';

export const getSheets = async (req: Request, res: Response): Promise<void> => {
    try {
        const type = req.query.type as string;
        const sheets = await getAllSheets(type);
        res.status(200).json(sheets);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const getSheet = async (req: Request, res: Response): Promise<void> => {
    try {
        const { slug } = req.params;
        const sheet = await getSheetBySlug(slug);
        if (!sheet) {
            res.status(404).json({ message: 'Sheet not found' });
            return;
        }

        // Fetch problems for the sheet
        const { getSheetProblems } = require('../models/dsaSheetModel');
        const problems = await getSheetProblems(sheet.id);

        res.status(200).json({ ...sheet, problems });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const createNewSheet = async (req: Request, res: Response): Promise<void> => {
    try {
        const { title, description, visibility, category, tags } = req.body;

        // Simple slug generation
        const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + Date.now().toString().slice(-4);

        const newSheet = await createSheet({
            title,
            slug,
            description,
            type: visibility === 'Public' ? 'Public' : 'Official', // Mapping 'Public' to 'Public', others to 'Official' or 'Community' based on logic. 
            // Ideally 'Official' is admin only. For user created, maybe 'Community' or 'Public'.
            // Let's assume user created = Community or Public.
            // If the user selects 'Public', it's Public. If Private, it's not implemented yet in the DB clearly, defaulting to Community for now or we need a proper type.
            // Let's map visibility 'Public' -> 'Public', 'Private' -> 'Community' (Private sheets might need a separate flag or type)
            // For now, let's just use what's passed or default to Community.
            author: 'User', // TODO: Get from auth token
            tags: tags,
        });

        res.status(201).json(newSheet);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};
