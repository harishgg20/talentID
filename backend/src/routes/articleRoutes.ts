import express from 'express';
import { getArticles, getArticle, syncArticles } from '../controllers/articleController';

const router = express.Router();

// GET /api/articles?category=Hackathon&page=1
router.get('/', getArticles);

// GET /api/articles/:id
router.get('/:id', getArticle);

// POST /api/articles/sync (Internal/Admin use)
router.post('/sync', syncArticles);

export default router;
