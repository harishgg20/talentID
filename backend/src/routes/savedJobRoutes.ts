
import express from 'express';
import { getSavedJobs, saveJob, deleteSavedJob } from '../controllers/savedJobController';
import { protect } from '../middlewares/authMiddleware';

const router = express.Router();

router.get('/', protect, getSavedJobs);
router.post('/', protect, saveJob);
router.delete('/:id', protect, deleteSavedJob);

export default router;
