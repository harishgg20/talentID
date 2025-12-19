import express from 'express';
import { postJob, getJobs, getJobById, deleteJob } from '../controllers/jobController';
import { protect, adminOnly } from '../middlewares/authMiddleware';
import { cacheMiddleware } from '../middlewares/cacheMiddleware';

const router = express.Router();

router.get('/', cacheMiddleware, getJobs); // Cache job listing
router.get('/:id', getJobById);

// Protected route to post a job
router.post('/', protect, postJob);
router.delete('/:id', protect, adminOnly, deleteJob);

import { migrateApplications, getApplications, addApplication, updateApplicationStatus, deleteApplication } from '../controllers/applicationController';

// Application Routes
router.post('/applications/migrate', migrateApplications); // Temp migration
router.get('/applications', protect, getApplications); // Get user's apps
router.post('/applications', protect, addApplication); // Add new app
router.put('/applications/:id', protect, updateApplicationStatus); // Update status
router.delete('/applications/:id', protect, deleteApplication); // Delete app

export default router;
