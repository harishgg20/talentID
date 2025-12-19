
import express from 'express';
import { getProblems, getStats, getTopics, getCompanies, migrateSheets, getUserStats, toggleStatus, getProblemBySlug } from '../controllers/dsaController';
import { getSheets, getSheet, createNewSheet } from '../controllers/dsaSheetController';
import { getRoadmaps, getRoadmapBySlug, seedRoadmaps } from '../controllers/roadmapController';

const router = express.Router();

router.get('/problems', getProblems);
router.get('/problems/:slug', getProblemBySlug);
router.get('/stats', getStats);
router.get('/topics', getTopics);
router.get('/companies', getCompanies);

// Sheet Routes
router.get('/sheets', getSheets);
router.get('/sheets/:slug', getSheet);
router.post('/sheets', createNewSheet);
router.post('/migrate', migrateSheets);

// Roadmap Routes
router.get('/roadmaps', getRoadmaps);
router.post('/roadmaps/seed', seedRoadmaps);
router.get('/roadmaps/:slug', getRoadmapBySlug);

// Progress Routes
router.post('/progress/toggle', toggleStatus);
router.get('/progress/user', getUserStats);

export default router;
