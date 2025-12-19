import { Request, Response } from 'express';
import { getAllArticles, createArticle, getArticleById, Article } from '../models/articleModel';

export const getArticles = async (req: Request, res: Response): Promise<void> => {
    try {
        const { category, search, page, limit } = req.query;
        const pageNum = page ? parseInt(page as string) : 1;
        const limitNum = limit ? parseInt(limit as string) : 20;
        const offset = (pageNum - 1) * limitNum;

        // Map frontend "tab" names to database categories if needed
        // e.g. "hackathon" -> "Hackathon"
        const categoryFilter = category ? (category as string) : undefined;

        const { articles, total } = await getAllArticles(categoryFilter, search as string, limitNum, offset);

        res.json({
            articles,
            total,
            page: pageNum,
            totalPages: Math.ceil(total / limitNum)
        });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const getArticle = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const article = await getArticleById(Number(id));
        if (!article) {
            res.status(404).json({ message: 'Article not found' });
            return;
        }
        res.json(article);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

// Internal endpoint for the aggregator service to push content
export const syncArticles = async (req: Request, res: Response): Promise<void> => {
    try {
        const articleData = req.body;
        const newArticle = await createArticle(articleData);
        res.status(201).json(newArticle);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};
